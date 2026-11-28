import { useContext } from "react";
import styles from "./toolbar.module.css";
import { MainContext } from "@/stores/useMain";
import { downloadBlob, formatDeckYdk } from "../../utils";
import useToast from "@/components/toast/Toast";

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
    <div className={styles.container}>
      {Toast}
      <button className="button" onClick={resetDeck}>
        Reset Deck
      </button>
      <button className="button" onClick={downloadYdk}>
        <i className="ri-file-download-line" /> .ydk
      </button>
    </div>
  );
};
