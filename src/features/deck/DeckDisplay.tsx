import { DeckList } from "./components/decklist/Decklist";
import { Toolbar } from "./components/toolbar/Toolbar";

export const DeckDisplay = () => {
  return (
    <div className="grow overflow-auto card">
      <Toolbar />
      <DeckList />
    </div>
  );
};
