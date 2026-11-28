import { Popup } from "@/components/popup/Popup";
import { Section } from "@/interfaces/interfaces";
import { Details } from "./components/details/Details";
import { EditMode } from "./components/edit-mode/EditMode";
import { useContext } from "react";
import { MainContext } from "@/stores/useMain";

export const Randomizer = (props: Section) => {
  const { deleteSection } = useContext(MainContext);

  return (
    <Details section={props}>
      <div className="flex gap-base ml-auto w-fit mt-auto">
        <button className="aspect-square w-auto button" onClick={() => deleteSection(props.id)}>
          <i className="ri-delete-bin-line" />
        </button>
        <Popup>
          <Popup.Toggle className="aspect-square w-auto button">
            <i className="ri-edit-line" />
          </Popup.Toggle>
          <Popup.Display className="">
            <EditMode initialValue={props} />
          </Popup.Display>
        </Popup>
      </div>
    </Details>
  );
};
