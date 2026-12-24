import sotrLibraryData from "./sotrLibrary.json";
import sotrShot9LibraryData from "./sotrShot9Library.json";
import sotrShot10LibraryData from "./sotrShot10Library.json";
import sotrShot11LibraryData from "./sotrShot11Library.json";
import sotrShot12LibraryData from "./sotrShot12Library.json";
import sotrShot16LibraryData from "./sotrShot16Library.json";
import sotrShot17LibraryData from "./sotrShot17Library.json";
import sotrShot18LibraryData from "./sotrShot18Library.json";
import sotrShot19LibraryData from "./sotrShot19Library.json";
import sotrShot20LibraryData from "./sotrShot20Library.json";

export type SotrShotTag = "shot0" | "shot1" | "shot2" | "shot3" | "shot4" | "shot5" | "shot6" | "shot7" | "shot8" | "shot9" | "shot10" | "shot11" | "shot12" | "shot16" | "shot17" | "shot18" | "shot19" | "shot20";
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
        ...((sotrShot16LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot17LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot18LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot19LibraryData as { items: SotrLibraryItem[] }).items),
        ...((sotrShot20LibraryData as { items: SotrLibraryItem[] }).items),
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
      shot16: this.getByShot("shot16").length,
      shot17: this.getByShot("shot17").length,
      shot18: this.getByShot("shot18").length,
      shot19: this.getByShot("shot19").length,
      shot20: this.getByShot("shot20").length,
    };
  }
}

export const sotrPropRegistry = new SotrPropRegistry();
