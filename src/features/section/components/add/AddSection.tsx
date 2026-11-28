import { Dropdown } from "@/components/dropdown/Dropdown";
import { sectionCategories } from "@/constants/constants";
import { Section, SectionType } from "@/interfaces/interfaces";
import { MainContext } from "@/stores/useMain";
import { useContext } from "react";

export const AddSection = () => {
  const { addSection } = useContext(MainContext);

  const handleAdd = (option: SectionType) => () => {
    addSection({
      id: crypto.randomUUID(),
      quantity: 0,
      type: option,
      requirements: [] as Section["requirements"],
    });
  };

  return (
    <Dropdown className="grow min-h-section shrink-0">
      <Dropdown.Toggle className="border-dashed grow empty-placeholder h-full button">Add Ruleset</Dropdown.Toggle>
      <Dropdown.Menu className="top-0 right-full mr-medium">
        {sectionCategories.map((option) => (
          <Dropdown.Item key={option} onClick={handleAdd(option)}>
            {option}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
};
