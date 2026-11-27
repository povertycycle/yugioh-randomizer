import { MainContext } from "@/stores/useMain";
import { useContext } from "react";
import json from "@/constants/yugioh.json";

const data = json as APIData;
const cards = data.cards;

export const DeckDisplay = () => {
  const { deck, sections, resetDeck } = useContext(MainContext);
  console.log(deck?.length);

  const downloadYdk = () => {
    if (!deck) return;
    const extraAmount =
      sections.find((section) => section.type === "extra")?.randomizers.find((randomizer) => randomizer.quantity)
        ?.quantity ?? 0;

    const main = deck.slice(0, deck.length - extraAmount);
    const extra = deck.slice(deck.length - extraAmount, deck.length);
    const idMain = main?.map((card) => String(card.id));
    const idExtra = extra?.map((card) => String(card.id));

    const content = "#main\n" + idMain.join("\n") + "\n#extra\n" + idExtra.join("\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "deck.ydk";

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  };

  return (
    !!deck && (
      <div className="h-full w-full flex overflow-auto flex-col">
        <button onClick={resetDeck}>Reset Deck</button>
        <button onClick={downloadYdk}>Download .ydk</button>
        <table className="w-full table-fixed border-collapse border">
          <thead>
            <tr>
              <th className="w-8">?</th>
              <th className="w-16">Id</th>
              <th className="w-32">name</th>
              <th className="w-48">desc</th>
              <th className="w-8">frameType</th>
              <th className="w-8">type</th>
            </tr>
          </thead>
          <tbody>
            {deck.map((card, i) => (
              <tr className="w-full" key={i}>
                <td>{cards.findIndex((c) => c.id === card.id)}</td>
                <td>{card.id}</td>
                <td>{card.name}</td>
                <td className="truncate overflow-hidden whitespace-nowrap">{card.desc}</td>
                <td>{card.frameType}</td>
                <td>{card.typeline ? card.typeline.join("") : card.race}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  );
};
