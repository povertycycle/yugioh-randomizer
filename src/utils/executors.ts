import json from "@/constants/yugioh.json";
import { GroupedDeck, Randomizer, Section, SectionType } from "@/interfaces/interfaces";
import { getRequirementsComparator, hasReachedLimit } from "./validator";

/**
 * internal types
 */
type SectionedDeck = { type: SectionType; cards: Card[] }[];

const data = json as APIData;

/**
 * utils
 */
function checkAllRequirements(card: Card, comparators: ReturnType<typeof getRequirementsComparator>) {
  return Object.values(comparators).every((check) => check(card));
}

function getCard(pool: Card[]): Card | null {
  if (pool.length < 1) return null;

  return pool[Math.floor(Math.random() * pool.length)];
}

function executeRandomizer(randomizer: Section): Card[] {
  const { quantity, type, requirements } = randomizer;
  const comparators = getRequirementsComparator(type, requirements);

  const cards: Card[] = [];
  let pool = data.cards.filter((card) => checkAllRequirements(card, comparators));

  while (cards.length < quantity && pool.length > 0) {
    const card = getCard(pool);
    if (!card) break;

    cards.push(card);

    if (hasReachedLimit(cards, card)) {
      pool = pool.filter((pCard) => pCard.id !== card.id);
    }
  }

  return cards;
}

/**
 * generate cards per section
 */
function generateSectionedDeck(sections: Randomizer): SectionedDeck {
  return sections.map((randomizer) => ({ type: randomizer.type, cards: executeRandomizer(randomizer) }));
}

export function generateDeck(sections: Randomizer): GroupedDeck {
  return generateSectionedDeck(sections).reduce(
    (acc, section) => ((acc[section.type] = (acc[section.type] ??= []).concat(section.cards)), acc),
    {} as GroupedDeck
  );
}
