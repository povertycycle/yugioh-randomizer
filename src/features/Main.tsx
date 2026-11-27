import { Randomizer, RandomizerSections, Section } from "@/interfaces/interfaces";
import { useState } from "react";
import { DeckDisplay } from "./deck/DeckDisplay";
import { SectionDisplay } from "./section/SectionDisplay";
import { MainContext } from "@/stores/useMain";
import { generateDeck } from "@/utils/executors";

export const Main = () => {
  /**
   * deck compositions
   */
  const [sections, setSections] = useState<RandomizerSections>([]);
  const [deck, setDeck] = useState<Deck | null>(null);

  const addSection = (section: Section) => setSections((prev) => [...prev, section]);
  const deleteSection = (id: string) => setSections((prev) => prev.filter((section) => id !== section.id));
  const addRandomizer = (id: string, randomizer: Randomizer) =>
    setSections((prev) =>
      prev.map((section) =>
        section.id === id ? { ...section, randomizers: [...section.randomizers, randomizer] } : section
      )
    );
  const deleteRandomizer = (id: string, index: number) =>
    setSections((prev) =>
      prev.map((section) =>
        section.id === id ? { ...section, randomizers: section.randomizers.filter((_, i) => i !== index) } : section
      )
    );
  const updateRandomizer = (sectionId: string, randomizer: Randomizer) =>
    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? { ...section, randomizers: section.randomizers.map((r) => (r.id !== randomizer.id ? r : randomizer)) }
          : section
      )
    );
  const resetDeck = () => setDeck(null);
  const randomize = () => {
    setDeck(generateDeck(sections));
  };

  return (
    <MainContext.Provider
      value={{
        sections,
        deck,
        addSection,
        deleteSection,
        addRandomizer,
        deleteRandomizer,
        updateRandomizer,
        resetDeck,
        randomize,
      }}
    >
      <div className="w-screen h-dvh flex gap-4 bg-[#e3e3e3]">
        <DeckDisplay />
        <SectionDisplay />
      </div>
    </MainContext.Provider>
  );
};
