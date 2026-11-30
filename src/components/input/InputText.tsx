import { ChangeEvent } from "react";

interface InputTextProps {
  id?: string;
  value: string | null | undefined;
  onChange: (value: string) => void;
}

export const InputText = ({ id, value, onChange }: InputTextProps) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return <input id={id} type="text" className="w-44" value={value ?? ""} onChange={handleChange} />;
};
