import sotrLibraryData from "./sotrLibrary.json";
import sotrShot9LibraryData from "./sotrShot9Library.json";
import sotrShot10LibraryData from "./sotrShot10Library.json";
import sotrShot11LibraryData from "./sotrShot11Library.json";
import sotrShot12LibraryData from "./sotrShot12Library.json";
import sotrShot13LibraryData from "./sotrShot13Library.json";
import sotrShot14LibraryData from "./sotrShot14Library.json";
import sotrShot15LibraryData from "./sotrShot15Library.json";
import sotrShot16LibraryData from "./sotrShot16Library.json";
import sotrShot17LibraryData from "./sotrShot17Library.json";
import sotrShot18LibraryData from "./sotrShot18Library.json";
import sotrShot19LibraryData from "./sotrShot19Library.json";
import sotrShot20LibraryData from "./sotrShot20Library.json";
import sotrShot21LibraryData from "./sotrShot21Library.json";
import sotrShot22LibraryData from "./sotrShot22Library.json";
import sotrShot23LibraryData from "./sotrShot23Library.json";
import sotrShot24LibraryData from "./sotrShot24Library.json";
import sotrShot25LibraryData from "./sotrShot25Library.json";
import sotrShot26LibraryData from "./sotrShot26Library.json";
import sotrShot27LibraryData from "./sotrShot27Library.json";
import sotrShot28LibraryData from "./sotrShot28Library.json";
import sotrShot29LibraryData from "./sotrShot29Library.json";
import sotrShot30LibraryData from "./sotrShot30Library.json";
import sotrShot31LibraryData from "./sotrShot31Library.json";
import sotrShot32LibraryData from "./sotrShot32Library.json";
import sotrShot33To40LibraryData from "./sotrShot33To40Library.json";
import sotrShot41To50LibraryData from "./sotrShot41To50Library.json";
import sotrShot55To60LibraryData from "./sotrShot55To60Library.json";
import sotrShot61To66LibraryData from "./sotrShot61To66Library.json";
import sotrShot67To82LibraryData from "./sotrShot67To82Library.json";
import sotrShot90LibraryData from "./sotrShot90Library.json";

export type SotrShotTag = "shot0" | "shot1" | "shot2" | "shot3" | "shot4" | "shot5" | "shot6" | "shot7" | "shot8" | "shot9" | "shot10" | "shot11" | "shot12" | "shot13" | "shot14" | "shot15" | "shot16" | "shot17" | "shot18" | "shot19" | "shot20" | "shot21" | "shot22" | "shot23" | "shot24" | "shot25" | "shot26" | "shot27" | "shot28" | "shot29" | "shot30" | "shot31" | "shot32" | "shot33" | "shot34" | "shot35" | "shot36" | "shot37" | "shot38" | "shot39" | "shot40" | "shot41" | "shot42" | "shot43" | "shot44" | "shot45" | "shot46" | "shot47" | "shot48" | "shot49" | "shot50" | "shot55" | "shot56" | "shot57" | "shot58" | "shot59" | "shot60" | "shot61" | "shot62" | "shot63" | "shot64" | "shot65" | "shot66" | "shot67" | "shot68" | "shot69" | "shot70" | "shot71" | "shot72" | "shot73" | "shot74" | "shot75" | "shot76" | "shot77" | "shot78" | "shot79" | "shot80" | "shot81" | "shot82" | "shot90";
export type SotrItemCategory =
  | "character"
  | "creature"
  | "npc"
  | "weapon"
  | "prop"
  | "object"
  | "fx";
export type SotrPreviewBg = "forest" | "sky" | "earth" | "kitchen" | "rain" | "district" | "capitol";

export interface SotrLibraryItem {
  id: string;
  label: string;
  category: SotrItemCategory;
  shots: SotrShotTag[];
  layer: "hero" | "foreground" | "mid" | "back";
  reusedFrom: string | null;
  modulePath?: string;
  defaultScale?: number;
  description: string;
  tags: string[];
  previewBg: SotrPreviewBg;
}

export interface SotrLibraryCatalog {
  schemaVersion: string;
  id: string;
  description: string;
  items: SotrLibraryItem[];
}

/**
 * Object-oriented registry wrapping `sotrLibrary.json` for Shots 1–5.
 * Supports fast ID lookup, shot/category filtering, cross-scene reuse queries,
 * and JSON export for external tooling or preview inspection.
 */
export class SotrPropRegistry {
  public readonly catalog: SotrLibraryCatalog;
  private readonly itemMap: Map<string, SotrLibraryItem>;

  constructor(
    catalog: SotrLibraryCatalog = {
      ...(sotrLibraryData as SotrLibraryCatalog),
      items: [
        ...((sotrLibraryData as SotrLibraryCatalog).items),
        ...((sotrShot9LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot10LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot11LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot12LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot13LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot14LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot15LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot16LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot17LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot18LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot19LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot20LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot21LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot22LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot23LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot24LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot25LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot26LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot27LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot28LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot29LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot30LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot31LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot32LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot33To40LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot41To50LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot55To60LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot61To66LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot67To82LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot90LibraryData as { items: SotrLibraryItem[] }).items),
      ],
    }
  ) {
    this.catalog = catalog;
    this.itemMap = new Map(catalog.items.map((item) => [item.id, item]));
  }

  public getAll(): SotrLibraryItem[] {
    return [...this.catalog.items];
  }

  public getById(id: string): SotrLibraryItem | undefined {
    return this.itemMap.get(id);
  }

  public getByShot(shot: SotrShotTag): SotrLibraryItem[] {
    return this.catalog.items.filter((item) => item.shots.includes(shot));
  }

  public getByCategory(category: SotrItemCategory): SotrLibraryItem[] {
    return this.catalog.items.filter((item) => item.category === category);
  }

  public getReusedItems(): SotrLibraryItem[] {
    return this.catalog.items.filter((item) => item.reusedFrom !== null);
  }

  public filter(options: {
    shot?: SotrShotTag | "all";
    category?: SotrItemCategory | "all";
    query?: string;
  }): SotrLibraryItem[] {
    const q = (options.query ?? "").trim().toLowerCase();
    return this.catalog.items.filter((item) => {
      if (options.shot && options.shot !== "all" && !item.shots.includes(options.shot)) {
        return false;
      }
      if (
        options.category &&
        options.category !== "all" &&
        item.category !== options.category
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q)) ||
        (item.reusedFrom?.toLowerCase().includes(q) ?? false)
      );
    });
  }

  public toJson(pretty = true): string {
    return JSON.stringify(this.catalog, null, pretty ? 2 : 0);
  }

  public getCountsByShot(): Record<SotrShotTag, number> {
    return {
      shot0: this.getByShot("shot0").length,
      shot1: this.getByShot("shot1").length,
      shot2: this.getByShot("shot2").length,
      shot3: this.getByShot("shot3").length,
      shot4: this.getByShot("shot4").length,
      shot5: this.getByShot("shot5").length,
      shot6: this.getByShot("shot6").length,
      shot7: this.getByShot("shot7").length,
      shot8: this.getByShot("shot8").length,
      shot9: this.getByShot("shot9").length,
      shot10: this.getByShot("shot10").length,
      shot11: this.getByShot("shot11").length,
      shot12: this.getByShot("shot12").length,
      shot13: this.getByShot("shot13").length,
      shot14: this.getByShot("shot14").length,
      shot15: this.getByShot("shot15").length,
      shot16: this.getByShot("shot16").length,
      shot17: this.getByShot("shot17").length,
      shot18: this.getByShot("shot18").length,
      shot19: this.getByShot("shot19").length,
      shot20: this.getByShot("shot20").length,
      shot21: this.getByShot("shot21").length,
      shot22: this.getByShot("shot22").length,
      shot23: this.getByShot("shot23").length,
      shot24: this.getByShot("shot24").length,
      shot25: this.getByShot("shot25").length,
      shot26: this.getByShot("shot26").length,
      shot27: this.getByShot("shot27").length,
      shot28: this.getByShot("shot28").length,
      shot29: this.getByShot("shot29").length,
      shot30: this.getByShot("shot30").length,
      shot31: this.getByShot("shot31").length,
      shot32: this.getByShot("shot32").length,
      shot33: this.getByShot("shot33").length,
      shot34: this.getByShot("shot34").length,
      shot35: this.getByShot("shot35").length,
      shot36: this.getByShot("shot36").length,
      shot37: this.getByShot("shot37").length,
      shot38: this.getByShot("shot38").length,
      shot39: this.getByShot("shot39").length,
      shot40: this.getByShot("shot40").length,
      shot41: this.getByShot("shot41").length,
      shot42: this.getByShot("shot42").length,
      shot43: this.getByShot("shot43").length,
      shot44: this.getByShot("shot44").length,
      shot45: this.getByShot("shot45").length,
      shot46: this.getByShot("shot46").length,
      shot47: this.getByShot("shot47").length,
      shot48: this.getByShot("shot48").length,
      shot49: this.getByShot("shot49").length,
      shot50: this.getByShot("shot50").length,
      shot55: this.getByShot("shot55").length,
      shot56: this.getByShot("shot56").length,
      shot57: this.getByShot("shot57").length,
      shot58: this.getByShot("shot58").length,
      shot59: this.getByShot("shot59").length,
      shot60: this.getByShot("shot60").length,
      shot61: this.getByShot("shot61").length,
      shot62: this.getByShot("shot62").length,
      shot63: this.getByShot("shot63").length,
      shot64: this.getByShot("shot64").length,
      shot65: this.getByShot("shot65").length,
      shot66: this.getByShot("shot66").length,
      shot67: this.getByShot("shot67").length,
      shot68: this.getByShot("shot68").length,
      shot69: this.getByShot("shot69").length,
      shot70: this.getByShot("shot70").length,
      shot71: this.getByShot("shot71").length,
      shot72: this.getByShot("shot72").length,
      shot73: this.getByShot("shot73").length,
      shot74: this.getByShot("shot74").length,
      shot75: this.getByShot("shot75").length,
      shot76: this.getByShot("shot76").length,
      shot77: this.getByShot("shot77").length,
      shot78: this.getByShot("shot78").length,
      shot79: this.getByShot("shot79").length,
      shot80: this.getByShot("shot80").length,
      shot81: this.getByShot("shot81").length,
      shot82: this.getByShot("shot82").length,
      shot90: this.getByShot("shot90").length,
    };
  }
}

export const sotrPropRegistry = new SotrPropRegistry();
