import { MainContext } from "@/stores/useMain";
import { useContext } from "react";
import { CardDetails } from "../card-details/CardDetails";

export const DeckList = () => {
  const { deck } = useContext(MainContext);
  return (
    <div className="w-full flex flex-col overflow-auto">
      {deck ? (
        Object.values(deck)
          .flat()
          .map((card, i) => <CardDetails key={i} {...card} />)
      ) : (
        <span className="text-placeholder">Randomize a deck</span>
      )}
    </div>
  );
};
