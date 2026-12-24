import os
import subprocess
import sys
import time
import urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "out"
OUT_DIR.mkdir(parents=True, exist_ok=True)
AUDIO_PATH = ROOT / "public" / "audio" / "v2.mp3"
FINAL_MP4 = OUT_DIR / "50th_hunger_games.mp4"
RAW_DIR = OUT_DIR / "raw_video"
RAW_DIR.mkdir(parents=True, exist_ok=True)

SHOTS = [
    ("shot0", 5.80),
    ("shot1", 2.10),
    ("shot2", 6.80),
    ("shot3", 9.30),
    ("shot4", 6.00),
    ("shot5", 6.00),
    ("shot6", 5.00),
    ("shot7", 5.70),
    ("shot8", 7.30),
    ("shot9", 3.73),
]

PORT = 4173
URL = f"http://localhost:{PORT}/?view=shot0"


def wait_for_server(url: str, timeout: float = 30.0) -> None:
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(url, timeout=2) as resp:
                if resp.status == 200:
                    return
        except Exception:
            time.sleep(0.35)
    raise RuntimeError(f"Server did not start at {url}")


def main() -> None:
    keep_captions = "--captions" in sys.argv
    if not AUDIO_PATH.exists():
        raise FileNotFoundError(f"Missing audio file: {AUDIO_PATH}")

    print("[1/4] Starting local Vite preview server...")
    server = subprocess.Popen(
        ["npm.cmd", "run", "preview", "--", "--port", str(PORT), "--strictPort"],
        cwd=str(ROOT),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    webm_path = None
    try:
        wait_for_server(URL)
        print("[2/4] Recording full S0-S9 reel via Playwright (1280x720)...")

        with sync_playwright() as p:
            browser = p.chromium.launch(
                channel="chrome",
                headless=True,
                args=[
                    "--use-gl=angle",
                    "--use-angle=swiftshader",
                    "--enable-webgl",
                    "--ignore-gpu-blocklist",
                    "--autoplay-policy=no-user-gesture-required",
                ],
            )
            context = browser.new_context(
                viewport={"width": 1280, "height": 720},
                record_video_dir=str(RAW_DIR),
                record_video_size={"width": 1280, "height": 720},
            )
            rec_start_ts = time.time()
            page = context.new_page()
            page.goto(URL, wait_until="networkidle", timeout=30000)

            # Turn off captions for clean cinematic output unless --captions passed
            if not keep_captions:
                cc_btn = page.locator('[data-testid="btn-toggle-all-captions"]')
                if cc_btn.count() > 0:
                    pressed = cc_btn.get_attribute("aria-pressed")
                    if pressed == "true":
                        cc_btn.click()
                        page.wait_for_timeout(100)

            # Hide all studio chrome so ONLY the 16:9 stage fills 1280x720
            page.add_style_tag(
                content="""
                header, [data-testid="sotr-dock"], .studio-dock, nav {
                  display: none !important;
                }
                main {
                  padding: 0 !important;
                  margin: 0 !important;
                }
                .stage-viewport-wrap, .stage-viewport-frame {
                  width: 1280px !important;
                  height: 720px !important;
                  max-width: none !important;
                  max-height: none !important;
                  border-radius: 0 !important;
                  border: none !important;
                  box-shadow: none !important;
                }
                """
            )
            # Trigger Play All so every shot restarts from frame 0 cleanly via resetKey
            play_all = page.locator('[data-testid="btn-play-all"]')
            if play_all.count() > 0:
                play_all.evaluate("el => el.click()")

            trim_start_sec = max(0.0, time.time() - rec_start_ts)
            total_sec = sum(d for _, d in SHOTS)
            print(f"  Trim start: {trim_start_sec:.2f}s | Recording {total_sec:.2f}s of S0-S9...")
            time.sleep(total_sec)

            video = page.video
            context.close()
            browser.close()
            if video:
                webm_path = Path(video.path())
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except subprocess.TimeoutExpired:
            server.kill()

    if not webm_path or not webm_path.exists():
        raise RuntimeError("Playwright did not produce a recorded video file.")

    print(f"[3/4] Muxing video with {AUDIO_PATH.name} via ffmpeg...")
    cmd = [
        "ffmpeg",
        "-y",
        "-ss", f"{trim_start_sec:.3f}",
        "-i", str(webm_path),
        "-i", str(AUDIO_PATH),
        "-c:v", "libx264",
        "-preset", "medium",
        "-crf", "20",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        "-movflags", "+faststart",
        str(FINAL_MP4),
    ]
    subprocess.run(cmd, check=True)
    print(f"[4/4] Done! Video saved to: {FINAL_MP4}")


if __name__ == "__main__":
    main()
