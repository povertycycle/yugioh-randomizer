import { MainContext } from "@/stores/useMain";
import { useContext } from "react";
import { splitComposition } from "./utils";

export const Composition = () => {
  const { sections } = useContext(MainContext);

  const composition = splitComposition(sections);

  return (
    <div className="flex gap-base">
      {Object.entries(composition).map(([key, quantity]) => (
        <div key={key} className="flex gap-base color-primary-container px-base items-center font-bold">
          <span className="capitalize">{key}</span>
          <span>{quantity}</span>
        </div>
      ))}
    </div>
  );
};
