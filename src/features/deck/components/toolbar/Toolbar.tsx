import useToast from "@/components/toast/Toast";
import { MainContext } from "@/stores/useMain";
import { useContext } from "react";
import { downloadBlob, formatDeckYdk } from "../../utils";

export const Toolbar = () => {
  const { toast, Toast } = useToast();
  const { deck, resetDeck } = useContext(MainContext);

  const downloadYdk = async () => {
    if (!deck) return;

    const ydk = formatDeckYdk(deck);
    const blob = new Blob([ydk], {
      type: "text/plain;charset=utf-8",
    });

    try {
      await downloadBlob(blob);
      toast({ message: "Deck downloaded" });
    } catch (err) {
      toast({ message: err instanceof Error ? err.message : String(err), type: "error" });
    }
  };

  return (
    <div className="flex gap-base">
      {Toast}
      <button className="button" onClick={downloadYdk}>
        <i className="ri-file-download-line" /> .ydk
      </button>
    </div>
  );
};
