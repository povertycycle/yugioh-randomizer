import { GroupedDeck, Randomizer, Section } from "@/interfaces/interfaces";
import { createContext, RefObject } from "react";

interface MainContext {
  /**
   * randomizer
   */
  sections: Randomizer;
  addSection: (section: Section) => void;
  deleteSection: (id: string) => void;
  updateSection: (id: string, newSection: Section) => void;
  /**
   * deck
   */
  deck: GroupedDeck | null;
  resetDeck: () => void;
  randomize: () => void;
  deckName: RefObject<string>;
  updateName: (name: string) => void;
}

export const MainContext = createContext<MainContext>({
  sections: [],
  addSection() {},
  deleteSection() {},
  updateSection() {},
  deck: null,
  resetDeck() {},
  randomize() {},
  deckName: { current: "" },
  updateName() {},
});
