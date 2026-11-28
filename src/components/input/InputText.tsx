import { ChangeEvent } from "react";

interface InputTextProps {
  value: string | null | undefined;
  onChange: (value: string) => void;
}

export const InputText = ({ value, onChange }: InputTextProps) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return <input type="text" value={value ?? "0"} onChange={handleChange} />;
};
