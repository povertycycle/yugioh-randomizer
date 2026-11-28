import { ChangeEvent, KeyboardEvent } from "react";

interface InputNumberProps {
  value: number | null | undefined;
  onChange: (value: number) => void;
  max?: number;
}

export const InputNumber = ({ value, onChange, max = 80 }: InputNumberProps) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value.replaceAll(/\D+/g, "") ?? "0");
    onChange(Math.min(newValue, max));
  };

  function removeInput(e: KeyboardEvent<HTMLInputElement>) {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "e", "-", "+"].includes(e.key)) {
      e.preventDefault();
    }
  }

  return <input type="text" value={value ?? "0"} onKeyDown={removeInput} onChange={handleChange} />;
};
