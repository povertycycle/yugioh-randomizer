import { GroupedDeck } from "@/interfaces/interfaces";

function deckToIds(deck: Deck | undefined): string[] {
  return deck?.map((card) => String(card.id).padStart(8, "0")) ?? [];
}

export function formatDeckYdk(deck: Partial<GroupedDeck>): string {
  const [main, extra] = [
    [...deckToIds(deck?.monster), ...deckToIds(deck?.spell), ...deckToIds(deck?.trap)],
    deckToIds(deck?.extra),
  ];
  return `#main\n${main.join("\n")}\n${extra.length > 0 ? `#extra\n${extra.join("\n")}\n` : ""}`;
}

export function downloadBlob(file: Blob): Promise<boolean> {
  return new Promise((resolve, reject) => {
    try {
      const url = URL.createObjectURL(file);

      const a = document.createElement("a");
      a.href = url;
      a.download = "deck.ydk";

      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      URL.revokeObjectURL(url);
      resolve(true);
    } catch (err) {
      reject(err);
    }
  });
}
