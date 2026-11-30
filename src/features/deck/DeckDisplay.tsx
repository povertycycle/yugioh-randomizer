import { DeckList } from "./components/decklist/Decklist";
import { Toolbar } from "./components/toolbar/Toolbar";

export const DeckDisplay = () => {
  return (
    <div className="w-full card h-full flex flex-col">
      <Toolbar />
      <DeckList />
    </div>
  );
};
