import { InputText } from "@/components/input/InputText";
import { MainContext } from "@/stores/useMain";
import { useContext, useEffect, useId, useState } from "react";

export const NameEditor = () => {
  const id = useId();
  const { updateName } = useContext(MainContext);
  const [name, setName] = useState<string>("");

  useEffect(() => {
    updateName(name);
  }, [name, updateName]);

  return (
    <div className="flex gap-base items-end">
      <label className="leading-4" htmlFor={id}>
        Deck name
      </label>
      <InputText id={id} value={name} onChange={setName} />
    </div>
  );
};
