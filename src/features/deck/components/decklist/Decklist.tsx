import { MainContext } from "@/stores/useMain";
import { useContext } from "react";
import styles from "./decklist.module.css";
import { CardDetails } from "../card-details/CardDetails";

export const DeckList = () => {
  const { deck } = useContext(MainContext);
  console.log(deck);

  return (
    <div className={styles.container}>
      {deck ? (
        Object.values(deck)
          .flat()
          .map((card) => <CardDetails key={card.id} {...card} />)
      ) : (
        <span className="text-placeholder">Randomize a deck</span>
      )}
    </div>
  );
};
