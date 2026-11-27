import { typeOptions } from "@/constants/constants";
import { SectionType } from "@/interfaces/interfaces";
import { MainContext } from "@/stores/useMain";
import { useContext } from "react";

export const AddRandomizer = ({ type, sectionId }: { type: SectionType; sectionId: string }) => {
  const { addRandomizer } = useContext(MainContext);

  return (
    <button
      onClick={() =>
        addRandomizer(sectionId, {
          id: crypto.randomUUID(),
          quantity: 0,
          requirements: { type: typeOptions[type] },
        })
      }
      className="border border-black h-10 rounded-md"
    >
      Add Randomizer
    </button>
  );
};
