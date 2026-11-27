import { randomizerCategories } from "@/constants/constants";
import { Randomizer } from "@/interfaces/interfaces";
import { useState } from "react";
import { EditMode } from "./EditMode";
import { RandomizerDisplay } from "./RandomizerDisplay";

interface RandomizerEditorProps {
  sectionId: string;
  type: (typeof randomizerCategories)[number];
}

export const RandomizerEditor = (props: Randomizer & RandomizerEditorProps) => {
  const [editMode, setEditMode] = useState<boolean>(false);

  const openEditor = () => setEditMode(true);
  const closeEditor = () => setEditMode(false);

  return (
    <div>
      {editMode && (
        <EditMode initialValue={props} type={props.type} sectionId={props.sectionId} closeEditor={closeEditor} />
      )}
      {!editMode && <RandomizerDisplay {...props} openEditor={openEditor} />}
    </div>
  );
};
