import { Section } from "@/interfaces/interfaces";
import { MainContext } from "@/stores/useMain";
import { useContext, useState } from "react";
import { EditMode } from "./components/EditMode";
import { DisplayMode } from "./components/DisplayMode";

export const Randomizer = (props: Section) => {
  const { deleteSection } = useContext(MainContext);
  const [editMode, setEditMode] = useState<boolean>(false);

  const openEdit = () => setEditMode(true);
  const closeEdit = () => setEditMode(false);

  return (
    <div className="border-2 border-primary flex flex-col w-section shrink-0">
      <div className="flex w-full justify-end border-b-2 border-primary gap-touch">
        <h1 className="my-auto mr-auto px-base font-bold capitalize">{props.type}</h1>
        {!editMode && (
          <button className="button-icon" onClick={openEdit}>
            <i className="ri-edit-line" />
          </button>
        )}
        <button className="button-icon" onClick={() => deleteSection(props.id)}>
          <i className="ri-delete-bin-line" />
        </button>
      </div>
      {editMode ? <EditMode initialValue={props} closeEdit={closeEdit} /> : <DisplayMode {...props} />}
    </div>
  );
};
