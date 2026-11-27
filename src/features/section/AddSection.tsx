import { randomizerCategories } from "@/constants/constants";
import { SectionType } from "@/interfaces/interfaces";
import { MainContext } from "@/stores/useMain";
import { useContext } from "react";

export const AddSection = () => {
  const { addSection } = useContext(MainContext);

  const handleAdd = (option: SectionType) => () => {
    addSection({
      id: crypto.randomUUID(),
      type: option,
      randomizers: [],
    });
  };

  return (
    <div className="w-48 flex flex-col justify-center items-center p-4 gap-4">
      {randomizerCategories.map((option) => (
        <button className="bg-white h-10 w-full rounded-md" onClick={handleAdd(option)} key={option}>
          {option}
        </button>
      ))}
    </div>
  );
};
