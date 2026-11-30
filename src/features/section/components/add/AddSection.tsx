import { Dropdown } from "@/components/dropdown/Dropdown";
import { sectionCategories, typeOptions } from "@/constants/constants";
import { SectionType } from "@/interfaces/interfaces";
import { MainContext } from "@/stores/useMain";
import { useContext } from "react";

const defaultRequirements = (type: keyof typeof typeOptions) => ({
  types: typeOptions[type],
});

export const AddSection = () => {
  const { addSection } = useContext(MainContext);

  const handleAdd = (option: SectionType) => () => {
    addSection({
      id: crypto.randomUUID(),
      quantity: 0,
      type: option,
      requirements: defaultRequirements(option),
    });
  };

  return (
    <Dropdown>
      <Dropdown.Toggle className="button">Add Ruleset</Dropdown.Toggle>
      <Dropdown.Menu className="bottom-full -mb-px">
        {sectionCategories.map((option) => (
          <Dropdown.Item key={option} onClick={handleAdd(option)}>
            {option}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
};
