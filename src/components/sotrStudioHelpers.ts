export type SotrViewId =
  | "shot0"
  | "shot1"
  | "shot2"
  | "shot3"
  | "shot4"
  | "shot5"
  | "shot6"
  | "shot7"
  | "shot8"
  | "shot9"
  | "shot10"
  | "shot11"
  | "shot12"
  | "shot16"
  | "shot17"
  | "shot18"
  | "shot19"
  | "shot20"
  | "library";

export function resolveInitialSotrShot(): SotrViewId {
  try {
    const params = new URLSearchParams(window.location.search);
    const v = params.get("view")?.toLowerCase();
    if (v === "shot0" || v === "intro" || v === "broll") return "shot0";
    if (v === "shot2" || v === "montage") return "shot2";
    if (v === "shot3" || v === "kitchen") return "shot3";
    if (v === "shot4" || v === "square") return "shot4";
    if (v === "shot5" || v === "archive") return "shot5";
    if (v === "shot6" || v === "broadcast") return "shot6";
    if (v === "shot7" || v === "seam" || v === "wall") return "shot7";
    if (v === "shot8" || v === "bowls" || v === "reaping") return "shot8";
    if (v === "shot9" || v === "arena" || v === "meadow") return "shot9";
    if (v === "shot10" || v === "bedroom" || v === "birthday") return "shot10";
    if (v === "shot11" || v === "hearth" || v === "abernathy" || v === "sid") return "shot11";
    if (v === "shot12" || v === "mine" || v === "minefire" || v === "shaft4") return "shot12";
    if (v === "shot16" || v === "covey" || v === "porch" || v === "lenore") return "shot16";
    if (v === "shot17" || v === "gumdrops" || v === "street") return "shot17";
    if (v === "shot18" || v === "drusilla" || v === "stage") return "shot18";
    if (v === "shot19" || v === "louella" || v === "maysilee") return "shot19";
    if (v === "shot20" || v === "wyatt" || v === "woodbine") return "shot20";
    if (v === "library") return "library";
    const s = params.get("shot")?.toLowerCase();
    if (s === "0" || s === "shot0") return "shot0";
    if (s === "2" || s === "shot2") return "shot2";
    if (s === "3" || s === "shot3") return "shot3";
    if (s === "4" || s === "shot4") return "shot4";
    if (s === "5" || s === "shot5") return "shot5";
    if (s === "6" || s === "shot6") return "shot6";
    if (s === "7" || s === "shot7") return "shot7";
    if (s === "8" || s === "shot8") return "shot8";
    if (s === "9" || s === "shot9") return "shot9";
    if (s === "10" || s === "shot10") return "shot10";
    if (s === "11" || s === "shot11") return "shot11";
    if (s === "12" || s === "shot12") return "shot12";
    if (s === "16" || s === "shot16") return "shot16";
    if (s === "17" || s === "shot17") return "shot17";
    if (s === "18" || s === "shot18") return "shot18";
    if (s === "19" || s === "shot19") return "shot19";
    if (s === "20" || s === "shot20") return "shot20";
    if (s === "library") return "library";
  } catch {
    // ignore malformed query
  }
  return "shot0";
}

export function loadShotSettings<T>(key: string, sanitize: (raw: Partial<T> | null) => T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw) return sanitize(JSON.parse(raw) as Partial<T>);
  } catch {
    // ignore storage errors
  }
  return sanitize(null);
}

export function saveShotSettings(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}
