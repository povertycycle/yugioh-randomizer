import { Randomizer, SectionType } from "@/interfaces/interfaces";
import {
  makeExactTextComparator,
  makeNameComparator,
  makeNumberComparator,
  makeTypeComparator,
  makeTypelineComparator,
} from "./comparators";

type Requirements = Randomizer["requirements"];
type ReqComparators = Partial<Record<keyof Requirements, (card: Card) => boolean>>;
type RandoComparators = {
  quantity: number;
  requirements: ReqComparators;
};

function getReqsComparator(
  sectionType: SectionType,
  { text, archetype, type, atk, def, level, scale, attribute, typeLines }: Requirements
): ReqComparators {
  const comparator: ReqComparators = {};

  if (!!text) comparator.text = makeNameComparator(text);
  if (!!type) comparator.type = makeTypeComparator(sectionType, type);
  if (!!typeLines) comparator.typeLines = makeTypelineComparator(typeLines);
  if (!!archetype) comparator.archetype = makeExactTextComparator("archetype", archetype);
  if (!!attribute) comparator.attribute = makeExactTextComparator("attribute", attribute);
  if (!!level) comparator.level = makeNumberComparator("level", ...level);
  if (!!scale) comparator.scale = makeNumberComparator("scale", ...scale);
  if (!!atk) comparator.atk = makeNumberComparator("atk", ...atk);
  if (!!def) comparator.def = makeNumberComparator("def", ...def);

  return comparator;
}

export function getRandomizerComparator(type: SectionType, { quantity, requirements }: Randomizer): RandoComparators {
  return {
    quantity,
    requirements: getReqsComparator(type, requirements),
  };
}

/**
 * utilities
 */
export function hasReachedLimit(deck: Card[], card: Card, limit: number = 3): boolean {
  return deck.filter((c) => c.name === card.name).length >= limit;
}

export function getPriceRange(card: Card): [number, number] {
  const prices = Object.values(card.card_prices);
  return [Math.min(...prices), Math.max(...prices)];
}
