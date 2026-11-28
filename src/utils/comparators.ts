import { RandomizerCategory, SectionType } from "@/interfaces/interfaces";
import sets from "@/constants/sets.json";

const cardSets: Record<
  string,
  {
    set_name: string;
    tcg_date: string[];
  }
> = sets;

/**
 * type target
 */
const typeComparison: Record<RandomizerCategory, keyof Card> = {
  monster: "frameType",
  extra: "frameType",
  spell: "race",
  trap: "race",
};

/**
 * types
 */
type ReturnValue = (card: Card) => boolean;
type NumberKey = Extract<keyof Card, "atk" | "def" | "level" | "scale">;

/**
 * comparator generators
 */
export function makeTextComparator(text: string): ReturnValue {
  return (card: Card) =>
    card.name.toLowerCase().includes(text.toLowerCase()) || card.desc.toLowerCase().includes(text.toLowerCase());
}

export function makeExactTextComparator(key: keyof Card, text: string): ReturnValue {
  return (card: Card) => card[key] === text;
}

export function makeTypeComparator(sectionType: SectionType, type: string[]): ReturnValue {
  /**
   * monster & extra checks Card.typeLines
   * spell & trap checks Card.race
   */
  const key = typeComparison[sectionType];
  if (sectionType === "monster" || sectionType === "extra") {
    return (card: Card) => type.some((t) => card[key] === t);
  } else {
    return (card: Card) => card.frameType === sectionType && type.some((t) => card[key] === t);
  }
}

export function makeNumberComparator(key: NumberKey, target: number, operator: Comparator): ReturnValue {
  switch (operator) {
    case "equal":
      return ({ [key]: value = 0 }: Card) => target === value;
    case "greater":
      return ({ [key]: value = 0 }: Card) => target < value;
    case "less":
      return ({ [key]: value = 0 }: Card) => target > value;
    case "equal-greater":
      return ({ [key]: value = 0 }: Card) => target <= value;
    case "equal-less":
      return ({ [key]: value = 0 }: Card) => target >= value;
    default:
      return () => false;
  }
}

export function makeTypelineComparator(value: string[]) {
  return ({ typeline = [] }: Card) => value.every((v) => typeline.includes(v));
}

export function makePriceComparator(priceRange: [number, number]) {
  return ({ card_prices }: Card) =>
    Object.values(card_prices).some((price) => priceRange[0] <= price && price <= priceRange[1]);
}

export function makeDateComparator(dateRange: [Date, Date]) {
  const [start, end] = dateRange.map((d) => d.toISOString().slice(0, 10));
  return ({ card_sets }: Card) => {
    return (
      !!card_sets && card_sets.some((set) => cardSets[set]?.tcg_date?.some((date) => start <= date && date <= end))
    );
  };
}
