import { GroupedDeck, Randomizer, Section } from "@/interfaces/interfaces";
import { MainContext } from "@/stores/useMain";
import { generateDeck } from "@/utils/executors";
import { useState } from "react";
import "remixicon/fonts/remixicon.css";
import "../styles/global.css";
import { DeckDisplay } from "./deck/DeckDisplay";
import { SectionDisplay } from "./section/SectionDisplay";

export const Main = () => {
  /**
   * deck compositions
   */
  const [sections, setSections] = useState<Randomizer>([]);
  const [deck, setDeck] = useState<GroupedDeck | null>(null);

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

  const ctxValue = {
    sections,
    deck,
    addSection,
    deleteSection,
    updateSection,
    resetDeck,
    randomize,
  };

  return (
    <div className="w-screen h-dvh flex max-sm:flex-col-reverse gap-medium p-medium bg-primary font-oxanium">
      <MainContext.Provider value={ctxValue}>
        <DeckDisplay />
        <SectionDisplay />
      </MainContext.Provider>
    </div>
  );
};
