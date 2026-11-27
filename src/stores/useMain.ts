import { Randomizer, RandomizerSections, Section } from "@/interfaces/interfaces";
import { createContext } from "react";

interface MainContext {
  sections: RandomizerSections;
  addSection: (section: Section) => void;
  deleteSection: (id: string) => void;
  addRandomizer: (id: string, randomizer: Randomizer) => void;
  deleteRandomizer: (id: string, index: number) => void;
  updateRandomizer: (sectionId: string, randomizer: Randomizer) => void;
  deck: Deck | null;
  resetDeck: () => void;
  randomize: () => void;
}

export const MainContext = createContext<MainContext>({
  sections: [],
  addSection(section) {},
  deleteSection(id) {},
  addRandomizer(id, randomizer) {},
  deleteRandomizer(id, index) {},
  updateRandomizer(id, randomizer) {},
  deck: [],
  resetDeck() {},
  randomize() {},
});
