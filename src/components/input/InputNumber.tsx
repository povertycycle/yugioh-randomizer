import { ChangeEvent, KeyboardEvent } from "react";

interface InputNumberProps {
  className?: string;
  value: number | null | undefined;
  onChange: (value: number | null) => void;
  max?: number;
}

export const InputNumber = ({ className, value, onChange, max = 80 }: InputNumberProps) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value.replaceAll(/\D+/g, "");
    onChange(!!newValue ? Math.min(parseInt(newValue), max) : null);
  };

  function removeInput(e: KeyboardEvent<HTMLInputElement>) {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "e", "-", "+"].includes(e.key)) {
      e.preventDefault();
    }
  }

  return (
    <input
      type="text"
      className={`w-16 ${className}`}
      value={value ?? "0"}
      onKeyDown={removeInput}
      onChange={handleChange}
    />
  );
};
