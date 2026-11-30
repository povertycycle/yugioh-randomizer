import { sectionCategories } from "@/constants/constants";

/**
 * options
 */
export type RandomizerCategory = (typeof sectionCategories)[number];

/**
 * base requirements
 */
interface Requirements {
  text: string;
  archetype: string;
  attribute: string;
  typeLines: string[]; // only in monsters
  types: string[];
  level: [number, Comparator];
  scale: [number, Comparator];
  atk: [number, Comparator];
  def: [number, Comparator];
  priceRange: [number, number];
  dateRange: [Date, Date];
  // name: string;
  // description: string;
}

/**
 * actual randomizer type
 */
export type NumberKey = Extract<keyof Card, "atk" | "def" | "level" | "scale">;
export type SectionType = RandomizerCategory;
export interface Section {
  id: string;
  quantity: number;
  type: SectionType;
  requirements: Partial<Requirements>;
}
export type Randomizer = Section[];
export type GroupedDeck = Record<SectionType, Card[]>;
