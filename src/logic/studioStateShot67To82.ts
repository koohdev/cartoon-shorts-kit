import { type SotrViewId } from "../components/sotrStudioHelpers";

/**
 * Isolated Shot 67–82 deep-link URL alias parser so studioState.ts stays strictly under 24 KB.
 */
export function resolveShot67To82ViewAlias(raw: string): SotrViewId | null {
  switch (raw) {
    case "shot67": case "malfunction": case "blackout": return "shot67";
    case "shot68": case "volcano": case "switches": return "shot68";
    case "shot69": case "lava": case "ash": return "shot69";
    case "shot70": case "rainresolve": return "shot70";
    case "shot71": case "lavarun": return "shot71";
    case "shot72": case "maze": case "ambush": return "shot72";
    case "shot73": case "barba": case "angler": return "shot73";
    case "shot74": case "dart": case "panachedart": return "shot74";
    case "shot75": case "maysileesave": case "blowgun": return "shot75";
    case "shot76": case "porcupine": case "quills": return "shot76";
    case "shot77": case "gamemakers": case "berm": return "shot77";
    case "shot78": case "teargas": case "hovercraft": return "shot78";
    case "shot79": case "blowtorch": case "ladybugs": return "shot79";
    case "shot80": case "cliff": case "cliffsplit": return "shot80";
    case "shot81": case "waterbirds": case "farewell": return "shot81";
    case "shot82": case "wellie": case "silka": return "shot82";
    default: return null;
  }
}
