import { MainContext } from "@/stores/useMain";
import { useContext } from "react";
import { AddSection } from "./components/add/AddSection";
import { Randomizer } from "./components/randomizer/Randomizer";

export const SectionDisplay = () => {
  const { sections, randomize } = useContext(MainContext);

  return (
    <div className="h-full flex flex-col min-w-mobile card gap-base">
      <AddSection />
      <div className="w-full gap-base flex flex-col overflow-y-auto sleek-scroll">
        {sections.map((props) => (
          <Randomizer key={props.id} {...props} />
        ))}
      </div>
      <button data-theme="reverse" className="button mt-auto" onClick={randomize}>
        Generate Deck
      </button>
    </div>
  );
};
