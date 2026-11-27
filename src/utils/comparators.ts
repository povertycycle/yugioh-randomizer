import { SectionType } from "@/interfaces/interfaces";

type ReturnValue = (card: Card) => boolean;
type NumberKey = Extract<keyof Card, "atk" | "def" | "level" | "scale" | "price">;

/**
 * comparator generators
 */
export function makeNameComparator(text: string): ReturnValue {
  return (card: Card) =>
    card.name.toLowerCase().includes(text.toLowerCase()) || card.desc.toLowerCase().includes(text.toLowerCase());
}

export function makeExactTextComparator(key: keyof Card, text: string): ReturnValue {
  return (card: Card) => card[key] === text;
}

export function makeTypeComparator(sectionType: SectionType, type: string[]): ReturnValue {
  if (sectionType === "monster" || sectionType === "extra") {
    return (card: Card) => type.some((t) => card.frameType === t);
  } else {
    return (card: Card) => card.frameType === sectionType && type.some((t) => card.race === t);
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
