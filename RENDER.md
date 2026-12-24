# Rendering Guide — 50th Hunger Games (`Sotr50th`)

## Location
All commands run from the project directory:
```powershell
cd "c:\Users\kochi\OneDrive\Desktop\50th\.agents\skills\cartoon-shorts-kit"
```

## 1. One-Time Setup
If `node_modules` is missing:
```powershell
npm.cmd install --legacy-peer-deps
```
(`--legacy-peer-deps` avoids the `@babel/core` v7/v8 peer conflict between `@remotion/studio-server` and `@vitejs/plugin-react`.)

Verify TypeScript compiles cleanly:
```powershell
npm.cmd run typecheck
```

## 2. Live Web Studio (Preview & Editing)
```powershell
npm.cmd run dev
```
Open `http://localhost:3000` in your browser.
- Use **S0 · Intro** through **S9 · Arena** tabs to inspect individual scenes.
- Use **CC On / CC Off** in the header to toggle captions across all 10 shots.
- Click **Play All** to play the continuous synced reel with `public/audio/v2.mp3` (`57.73s`).

## 3. Render Test Still (Fast Sanity Check)
Check a single frame before running a full video render:
```powershell
# Scene 0 (frame 60)
npx.cmd remotion still shorts/sotr_50th/index.ts Sotr50th out/test_s0.png --frame=60 --scale=0.5 --gl=angle --timeout=120000

# Scene 1 (frame 410)
npx.cmd remotion still shorts/sotr_50th/index.ts Sotr50th out/test_s1.png --frame=410 --scale=0.5 --gl=angle --timeout=120000
```

## 4. Full Video Render (1920x1080 · 16:9 · 60fps)

### Clean Master (No Captions)
```powershell
npx.cmd remotion render shorts/sotr_50th/index.ts Sotr50th out/sotr_50th_1080p60.mp4 --crf=16 --gl=angle --concurrency=2 --timeout=120000
```

### With Captions
```powershell
npx.cmd remotion render shorts/sotr_50th/index.ts Sotr50thCaptions out/sotr_50th_1080p60_captions.mp4 --crf=16 --gl=angle --concurrency=2 --timeout=120000
```

> **Note:** On machines without GPU / ANGLE support, swap `--gl=angle` for `--gl=swangle --concurrency=1`.

## 5. Key Files & Settings
- Composition config (`1920x1080`, `60fps`, `showCaptions`): `shorts/sotr_50th/Root.tsx`
- Sequence & audio (`public/audio/v2.mp3`): `shorts/sotr_50th/Sotr50thVideo.tsx`
- Layer positioning CSS for Remotion: `shorts/sotr_50th/stage.css`
- Per-shot timing (`REEL_SHOT_DURATIONS_MS`, total `57730 ms`): `src/logic/sotrReelController.ts`
