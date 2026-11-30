import { Composition } from "./Composition";
import { NameEditor } from "./NameEditor";

export const Header = () => {
  return (
    <div className="flex flex-col">
      <h1 className="text-xl font-bold">Randomizer Settings</h1>
      <div className="flex justify-between mt-touch">
        <NameEditor />
        <Composition />
      </div>
    </div>
  );
};
