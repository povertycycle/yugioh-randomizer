import { MainContext } from "@/stores/useMain";
import { useContext } from "react";
import { AddSection } from "./components/add/AddSection";
import { Randomizer } from "./components/randomizer/Randomizer";
import { Header } from "./header/Header";

export const SectionDisplay = () => {
  const { sections, randomize, resetDeck } = useContext(MainContext);

  return (
    <div className="w-full h-randomizer shrink-0 card flex flex-col gap-medium">
      <Header />
      <div className="w-full h-full flex gap-medium overflow-x-auto">
        {sections.map((props) => (
          <Randomizer key={props.id} {...props} />
        ))}
      </div>
      <div className="flex gap-base">
        <AddSection />
        <button data-theme="red" className="ml-auto button" onClick={resetDeck}>
          Reset Deck
        </button>
        <button data-theme="reverse" className="button" onClick={randomize}>
          Generate Deck
        </button>
      </div>
    </div>
  );
};
