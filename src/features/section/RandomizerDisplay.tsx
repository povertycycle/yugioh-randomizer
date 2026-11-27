import { Randomizer } from "@/interfaces/interfaces";

interface RandomizerDisplayProps {
  openEditor: () => void;
}

export const RandomizerDisplay = ({ id, quantity, requirements, openEditor }: Randomizer & RandomizerDisplayProps) => {
  return (
    <div className="w-full flex flex-col gap-2">
      <h1>Randomizer {id}</h1>
      <span>Qty: {quantity}</span>
      {Object.entries(requirements).map(([k, v]) => (
        <span key={k}>
          {k}: {typeof v === "object" ? v.join("-") : v}
        </span>
      ))}
      <button className="w-full h-10 rounded-md border border-black" onClick={openEditor}>
        Edit Randomizer
      </button>
    </div>
  );
};
