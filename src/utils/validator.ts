import { Section, SectionType } from "@/interfaces/interfaces";
import {
  makeDateComparator,
  makeExactTextComparator,
  makeNumberComparator,
  makePriceComparator,
  makeTextComparator,
  makeTypeComparator,
  makeTypelineComparator,
} from "./comparators";

type Requirements = Section["requirements"];
type Comparator = Partial<Record<keyof Requirements, (card: Card) => boolean>>;

/**
 * primary comparator
 */
export function getRequirementsComparator(
  sectionType: SectionType,
  { text, archetype, types, atk, def, level, scale, attribute, typeLines, priceRange, dateRange }: Requirements
): Comparator {
  const comparator: Comparator = {};

  if (!!text) comparator.text = makeTextComparator(text);
  if (!!types) comparator.types = makeTypeComparator(sectionType, types);
  if (!!typeLines) comparator.typeLines = makeTypelineComparator(typeLines);
  if (!!archetype) comparator.archetype = makeExactTextComparator("archetype", archetype);
  if (!!attribute) comparator.attribute = makeExactTextComparator("attribute", attribute);
  if (!!level) comparator.level = makeNumberComparator("level", ...level);
  if (!!scale) comparator.scale = makeNumberComparator("scale", ...scale);
  if (!!atk) comparator.atk = makeNumberComparator("atk", ...atk);
  if (!!def) comparator.def = makeNumberComparator("def", ...def);
  if (!!priceRange) comparator.priceRange = makePriceComparator(priceRange);
  if (!!dateRange) comparator.dateRange = makeDateComparator(dateRange);

  return comparator;
}

/**
 * utilities
 */
export function hasReachedLimit(deck: Card[], card: Card, limit: number = 3): boolean {
  return deck.filter((c) => c.id === card.id).length >= limit;
}
