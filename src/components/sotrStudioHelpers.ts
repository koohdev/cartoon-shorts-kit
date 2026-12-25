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
  | "shot21"
  | "shot22"
  | "shot23"
  | "shot24"
  | "shot25"
  | "shot26"
  | "shot27"
  | "shot28"
  | "shot29"
  | "shot30"
  | "shot31"
  | "shot32"
  | "shot33"
  | "shot34"
  | "shot35"
  | "shot36"
  | "shot37"
  | "shot38"
  | "shot39"
  | "shot40"
  | "shot41"
  | "shot42"
  | "shot43"
  | "shot44"
  | "shot45"
  | "shot46"
  | "shot47"
  | "shot48"
  | "shot49"
  | "shot50"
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
    if (v === "shot21" || v === "chase") return "shot21";
    if (v === "shot22" || v === "sniper") return "shot22";
    if (v === "shot23" || v === "impact") return "shot23";
    if (v === "shot24" || v === "scramble") return "shot24";
    if (v === "shot25" || v === "shield") return "shot25";
    if (v === "shot26" || v === "pinned") return "shot26";
    if (v === "shot27" || v === "point") return "shot27";
    if (v === "shot28" || v === "stairs") return "shot28";
    if (v === "shot29" || v === "lineup") return "shot29";
    if (v === "shot30" || v === "sting") return "shot30";
    if (v === "shot31" || v === "train") return "shot31";
    if (v === "shot32" || v === "parade" || v === "horses") return "shot32";
    if (v === "shot33" || v === "bolt" || v === "flares") return "shot33";
    if (v === "shot34" || v === "crash" || v === "wreck") return "shot34";
    if (v === "shot35" || v === "carry" || v === "march") return "shot35";
    if (v === "shot36" || v === "mansion" || v === "snow") return "shot36";
    if (v === "shot37" || v === "loulou" || v === "lou-lou") return "shot37";
    if (v === "shot38" || v === "gym" || v === "ampert" || v === "beetee") return "shot38";
    if (v === "shot39" || v === "plan" || v === "diagram") return "shot39";
    if (v === "shot40" || v === "pact" || v === "clasp") return "shot40";
    if (v === "shot41" || v === "brawl" || v === "panache") return "shot41";
    if (v === "shot42" || v === "score" || v === "lounge") return "shot42";
    if (v === "shot43" || v === "lift" || v === "elevator") return "shot43";
    if (v === "shot44" || v === "meadow" || v === "paradise") return "shot44";
    if (v === "shot45" || v === "countdown" || v === "gong") return "shot45";
    if (v === "shot46" || v === "grab" || v === "cornucopia") return "shot46";
    if (v === "shot47" || v === "bloodbath" || v === "melee") return "shot47";
    if (v === "shot48" || v === "fallen" || v === "eighteen") return "shot48";
    if (v === "shot49" || v === "woods" || v === "escape") return "shot49";
    if (v === "shot50" || v === "creek" || v === "rabbit") return "shot50";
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
    if (s === "21" || s === "shot21") return "shot21";
    if (s === "22" || s === "shot22") return "shot22";
    if (s === "23" || s === "shot23") return "shot23";
    if (s === "24" || s === "shot24") return "shot24";
    if (s === "25" || s === "shot25") return "shot25";
    if (s === "26" || s === "shot26") return "shot26";
    if (s === "27" || s === "shot27") return "shot27";
    if (s === "28" || s === "shot28") return "shot28";
    if (s === "29" || s === "shot29") return "shot29";
    if (s === "30" || s === "shot30") return "shot30";
    if (s === "31" || s === "shot31") return "shot31";
    if (s === "32" || s === "shot32") return "shot32";
    if (s === "33" || s === "shot33") return "shot33";
    if (s === "34" || s === "shot34") return "shot34";
    if (s === "35" || s === "shot35") return "shot35";
    if (s === "36" || s === "shot36") return "shot36";
    if (s === "37" || s === "shot37") return "shot37";
    if (s === "38" || s === "shot38") return "shot38";
    if (s === "39" || s === "shot39") return "shot39";
    if (s === "40" || s === "shot40") return "shot40";
    if (s === "41" || s === "shot41") return "shot41";
    if (s === "42" || s === "shot42") return "shot42";
    if (s === "43" || s === "shot43") return "shot43";
    if (s === "44" || s === "shot44") return "shot44";
    if (s === "45" || s === "shot45") return "shot45";
    if (s === "46" || s === "shot46") return "shot46";
    if (s === "47" || s === "shot47") return "shot47";
    if (s === "48" || s === "shot48") return "shot48";
    if (s === "49" || s === "shot49") return "shot49";
    if (s === "50" || s === "shot50") return "shot50";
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
