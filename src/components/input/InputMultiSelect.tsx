import { Dropdown } from "../dropdown/Dropdown";

interface InputMultiSelectProps {
  values: string[];
  options: string[];
  onChange: (values: string[]) => void;
  className?: string;
}

function isActive(value: string, list: string[]) {
  return list.includes(value);
}

function formatText(text: string) {
  return text.replaceAll("_", " ");
}

export const InputMultiSelect = ({ values, options, className, onChange }: InputMultiSelectProps) => {
  const addOption = (option: string) => () => onChange([...values, option]);
  const removeOption = (option: string) => () => onChange(values.filter((value) => value !== option));

  return (
    <Dropdown className="grow">
      <Dropdown.Toggle data-theme="light" className="button-dropdown w-full flex items-center justify-center">
        {values.length <= 0 ? "Select Type" : <span className="capitalize">{formatText(values[0])}</span>}
        {values.length > 1 && <span className="ml-auto">{values.length}+</span>}
      </Dropdown.Toggle>
      <Dropdown.Menu className={`menu ${className}`}>
        {options.map((option) => (
          <span
            data-active={isActive(option, values)}
            className='data-[active="true"]:bg-primary-8 menu-item'
            key={option}
            onClick={isActive(option, values) ? removeOption(option) : addOption(option)}
          >
            {formatText(option)}
          </span>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
};
