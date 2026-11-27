import json from "@/constants/yugioh.json";
import { Randomizer, RandomizerSections, SectionType } from "@/interfaces/interfaces";
import { getRandomizerComparator, hasReachedLimit } from "./validator";

const data = json as APIData;

function getCard(pool: Card[]): Card | null {
  if (pool.length < 1) return null;

  return pool[Math.floor(Math.random() * pool.length)];
}

function checkAllRequirements(card: Card, requirements: ReturnType<typeof getRandomizerComparator>["requirements"]) {
  return Object.values(requirements).every((check) => check(card));
}

function executeRandomizer(type: SectionType, randomizer: Randomizer): Deck {
  const { quantity, requirements } = getRandomizerComparator(type, randomizer);

  const cards: Deck = [];
  let pool = data.cards.filter((card) => checkAllRequirements(card, requirements));
  if (pool.length < Math.ceil(quantity / 3)) return cards;

  while (cards.length < quantity) {
    const card = getCard(pool);
    if (!card) break;

    cards.push(card);

    if (hasReachedLimit(cards, card)) {
      pool = pool.filter((pCard) => pCard.name !== card.name);
    }
  }

  return cards;
}

export function generateDeck(sections: RandomizerSections): Deck {
  return sections.flatMap(({ randomizers, type }) =>
    randomizers.flatMap((randomizer) => executeRandomizer(type, randomizer))
  );
}
