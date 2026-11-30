import { GroupedDeck, Randomizer, Section } from "@/interfaces/interfaces";
import { MainContext } from "@/stores/useMain";
import { generateDeck } from "@/utils/executors";
import { useRef, useState } from "react";
import "remixicon/fonts/remixicon.css";
import "../styles/global.css";
import { DeckDisplay } from "./deck/DeckDisplay";
import { SectionDisplay } from "./section/SectionDisplay";
import { Footer } from "./Footer";

export const Main = () => {
  /**
   * deck compositions
   */
  const [sections, setSections] = useState<Randomizer>([]);
  const [deck, setDeck] = useState<GroupedDeck | null>(null);
  const deckName = useRef<string>("");

  /**
   * crud
   */
  const addSection = (section: Section) => setSections((prev) => [...prev, section]);
  const deleteSection = (id: string) => setSections((prev) => prev.filter((section) => id !== section.id));
  const updateSection = (id: string, updatedSection: Section) =>
    setSections((prev) => prev.map((section) => (section.id === id ? updatedSection : section)));

  /**
   * deck crud
   */
  const randomize = () => setDeck(generateDeck(sections));
  const resetDeck = () => setDeck(null);
  const updateName = (value: string) => (deckName.current = value);

  const ctxValue = {
    sections,
    addSection,
    deleteSection,
    updateSection,
    deck,
    resetDeck,
    randomize,
    deckName,
    updateName,
  };

  return (
    <div className="flex flex-col w-full gap-base p-base max-w-super mx-auto">
      <h1 className="text-3xl font-bold leading-8 py-2">Yu-Gi-Oh! Deck Randomizer</h1>
      <div className="flex flex-col gap-base">
        <MainContext.Provider value={ctxValue}>
          <SectionDisplay />
          <DeckDisplay />
        </MainContext.Provider>
      </div>
      <Footer />
    </div>
  );
};
