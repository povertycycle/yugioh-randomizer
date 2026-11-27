import { cardTypeLines, monsterAttributes, randomizerCategories } from "@/constants/constants";

/**
 * options
 */
export type ValidAttributes = (typeof monsterAttributes)[number];
export type ValidCardType = (typeof cardTypeLines)[number];
export type RandomizerCategory = (typeof randomizerCategories)[number];

/**
 * base requirements
 */
interface Requirements {
  text: string;
  archetype: string;
  type: string[];
  level: [number, Comparator];
  scale: [number, Comparator];
  atk: [number, Comparator];
  def: [number, Comparator];
  attribute: ValidAttributes;
  typeLines: ValidCardType[]; // only in monsters
  // name: string;
  // description: string;
  // price: [number, Comparator];
}

/**
 * actual randomizer type
 */
export interface Randomizer {
  id: string;
  quantity: number;
  requirements: Partial<Requirements>;
}

export type SectionType = (typeof randomizerCategories)[number];
export type Section = {
  id: string;
  type: SectionType;
  randomizers: Randomizer[];
};

export type RandomizerSections = Section[];
