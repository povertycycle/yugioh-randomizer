import { MainContext } from "@/stores/useMain";
import { useContext } from "react";
import { AddSection } from "./AddSection";
import { Section } from "./Section";

export const SectionDisplay = () => {
  const { sections, deck, randomize } = useContext(MainContext);

  return (
    deck === null && (
      <div className="w-full h-full flex flex-col p-6">
        <div className="w-full h-8 bg-white">
          <button onClick={randomize}>Generate Deck</button>
        </div>
        <div className="h-0 grow w-full overflow-auto flex gap-4">
          {sections.map(({ id, type, randomizers }) => (
            <Section key={id} id={id} type={type} randomizers={randomizers} />
          ))}
          <AddSection />
        </div>
      </div>
    )
  );
};
