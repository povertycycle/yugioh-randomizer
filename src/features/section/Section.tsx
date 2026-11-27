import { Section as TSection } from "@/interfaces/interfaces";
import { MainContext } from "@/stores/useMain";
import { useContext } from "react";
import { AddRandomizer } from "./AddRandomizer";
import { RandomizerEditor } from "./RandomizerEditor";

export const Section = ({ id, type, randomizers }: TSection) => {
  const { deleteSection } = useContext(MainContext);

  return (
    <div className="w-48 flex flex-col p-4 bg-white rounded-2xl gap-4">
      <h1 className="bg-black rounded-md text-white p-2">{type}</h1>
      <button className="border-black border rounded-md h-10 w-full" onClick={() => deleteSection(id)}>
        Delete Section
      </button>
      <AddRandomizer sectionId={id} type={type} />
      {randomizers.map((randomizer) => (
        <RandomizerEditor key={randomizer.id} type={type} sectionId={id} {...randomizer} />
      ))}
    </div>
  );
};
