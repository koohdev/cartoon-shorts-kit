import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function loadEnvKey(keyName) {
  const envPath = path.join(rootDir, ".env");
  if (!fs.existsSync(envPath)) return null;
  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const match = line.match(/^([^#=]+)=(.*)$/);
    if (match && match[1].trim() === keyName) {
      return match[2].trim().replace(/^["']|["']$/g, "");
    }
  }
  return null;
}

const API_KEY = process.env.ELEVENLABS_API_KEY || loadEnvKey("ELEVENLABS_API_KEY");
if (!API_KEY) {
  console.error("Missing ELEVENLABS_API_KEY in .env");
  process.exit(1);
}

const VOICE_ID = "lxYfHSkYm1EzQzGhdbfc";
const OUT_DIR = path.join(rootDir, "public", "audio");
fs.mkdirSync(OUT_DIR, { recursive: true });

const SHOTS = [
  {
    id: "shot1",
    text: "In the 50th Hunger Games, Haymitch Abernathy did not just fight to live. He tried to break the whole arena.",
  },
  {
    id: "shot2",
    text: "He planted a charge under the ground, fought mutant animals, and used the Capitol's own wall as a weapon.",
  },
  {
    id: "shot3",
    text: "Most people only know him as the drunk mentor from District 12. They do not know what broke him—or the secret he kept for twenty-four years.",
  },
  {
    id: "shot4",
    text: "The story starts twenty-four years before Katniss Everdeen. It was the Second Quarter Quell.",
  },
  {
    id: "shot5",
    text: "Every twenty-five years, the Capitol changes the rules of the Hunger Games to make them worse.",
  },
  {
    id: "shot6",
    text: "For the 50th Games, President Snow read a special card on live TV.",
  },
  {
    id: "shot7",
    text: "He said that two rebels died for every Capitol citizen in the old war.",
  },
  {
    id: "shot8",
    text: "So this year, every district had to send twice as many kids. Two boys and two girls from each district.",
  },
  {
    id: "shot9",
    text: "Forty-eight kids in one arena.",
  },
];

async function generateShot(shot) {
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "xi-api-key": API_KEY,
      "Content-Type": "application/json",
      Accept: "audio/mpeg",
    },
    body: JSON.stringify({
      text: shot.text,
      model_id: "eleven_multilingual_v2",
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`${shot.id} failed (${res.status}): ${errText}`);
  }

  const buffer = Buffer.from(await res.arrayBuffer());
  const outPath = path.join(OUT_DIR, `${shot.id}.mp3`);
  fs.writeFileSync(outPath, buffer);
  console.log(`Generated ${outPath} (${buffer.length} bytes)`);
}

for (const shot of SHOTS) {
  await generateShot(shot);
}
console.log("All 9 voiceover files generated.");
