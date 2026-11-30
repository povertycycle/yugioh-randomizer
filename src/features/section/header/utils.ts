import { Randomizer, SectionType } from "@/interfaces/interfaces";

function isMainDeck(section: SectionType): boolean {
  return section === "monster" || section === "spell" || section === "trap";
}

function isExtraDeck(section: SectionType): boolean {
  return section === "extra";
}

export function splitComposition(sections: Randomizer): {
  main: number;
  extra: number;
  side: number;
} {
  return sections.reduce(
    (acc, curr) => {
      if (isMainDeck(curr.type)) {
        acc.main += curr.quantity;
      } else if (isExtraDeck(curr.type)) {
        acc.extra += curr.quantity;
      }
      return acc;
    },
    {
      main: 0,
      extra: 0,
      side: 0,
    }
  );
}
