import { InputNumber } from "@/components/input/InputNumber";
import { NumberKey, Section } from "@/interfaces/interfaces";
import { MainContext } from "@/stores/useMain";
import { useContext, useState } from "react";
import { Wrapper } from "./Wrapper";
import { InputText } from "@/components/input/InputText";
import { Dropdown } from "@/components/dropdown/Dropdown";
import { archetypeList, cardTypeLines, monsterAttributes, typeOptions } from "@/constants/constants";
import { InputMultiSelect } from "@/components/input/InputMultiSelect";
import { InputSelection } from "@/components/input/InputSelection";

interface EditModeProps {
  initialValue: Section;
  closeEdit: () => void;
}

export const EditMode = ({ initialValue, closeEdit }: EditModeProps) => {
  const { id, type } = initialValue;
  const { updateSection } = useContext(MainContext);
  const [payload, setPayload] = useState<Section>(initialValue);
  const {
    quantity,
    requirements: { text, archetype, types, level, atk, def, scale, attribute, typeLines },
  } = payload;

  /**
   * primary updater
   */
  const handleQuantityChange = (quantity: number | null) =>
    setPayload((prev) => ({ ...prev, quantity: quantity ?? 0 }));
  const handleTextChange = (value: string) =>
    setPayload((prev) => ({ ...prev, requirements: { ...prev.requirements, text: value } }));
  const handleSelectionChange = (key: keyof Section["requirements"], value: string) => () =>
    setPayload((prev) => ({ ...prev, requirements: { ...prev.requirements, [key]: value } }));
  const handleMultiSelect = (key: "types" | "typeLines") => (values: string[]) =>
    setPayload((prev) => ({ ...prev, requirements: { ...prev.requirements, [key]: values } }));
  const handleSignChange = (key: NumberKey) => (value: Comparator) =>
    setPayload((prev) => ({
      ...prev,
      requirements: { ...prev.requirements, [key]: [prev.requirements[key]?.[0] ?? 0, value] },
    }));
  const handleNumberChange = (key: NumberKey) => (value: number | null) =>
    setPayload((prev) => ({
      ...prev,
      requirements: { ...prev.requirements, [key]: [value, prev.requirements[key]?.[1]] },
    }));

  const handleSave = () => {
    updateSection(id, payload);
    closeEdit();
  };

  return (
    <div className="w-full flex flex-col h-full gap-base">
      <div className="w-full h-0 grow overflow-y-auto gap-base flex flex-col p-base">
        <Wrapper title="Quantity">
          <InputNumber value={quantity} onChange={handleQuantityChange} />
        </Wrapper>
        <Wrapper title="Text">
          <InputText value={text} onChange={handleTextChange} />
        </Wrapper>
        <Wrapper title="Type">
          <InputMultiSelect
            className="mt-touch top-full"
            values={types ?? []}
            options={typeOptions[type]}
            onChange={handleMultiSelect("types")}
          />
        </Wrapper>
        {(type === "monster" || type === "extra") && (
          <>
            <Wrapper title="Level">
              <div className="flex gap-touch h-editor">
                <InputSelection<Comparator>
                  options={[
                    { value: "less", title: "<" },
                    { value: "equal-less", title: "<=" },
                    { value: "equal", title: "=" },
                    { value: "equal-greater", title: ">=" },
                    { value: "greater", title: ">" },
                  ]}
                  active={level?.[1]}
                  setActive={handleSignChange("level")}
                />
                <InputNumber
                  className="h-full aspect-square w-editor"
                  value={level?.[0]}
                  onChange={handleNumberChange("level")}
                />
              </div>
            </Wrapper>
            <Wrapper title="ATK">
              <div className="flex gap-touch h-editor">
                <InputSelection<Comparator>
                  options={[
                    { value: "less", title: "<" },
                    { value: "equal-less", title: "<=" },
                    { value: "equal", title: "=" },
                    { value: "equal-greater", title: ">=" },
                    { value: "greater", title: ">" },
                  ]}
                  active={atk?.[1]}
                  setActive={handleSignChange("atk")}
                />
                <InputNumber
                  className="h-full aspect-square w-editor"
                  value={atk?.[0]}
                  onChange={handleNumberChange("atk")}
                />
              </div>
            </Wrapper>
            <Wrapper title="DEF">
              <div className="flex gap-touch h-editor">
                <InputSelection<Comparator>
                  options={[
                    { value: "less", title: "<" },
                    { value: "equal-less", title: "<=" },
                    { value: "equal", title: "=" },
                    { value: "equal-greater", title: ">=" },
                    { value: "greater", title: ">" },
                  ]}
                  active={def?.[1]}
                  setActive={handleSignChange("def")}
                />
                <InputNumber
                  className="h-full aspect-square w-editor"
                  value={def?.[0]}
                  onChange={handleNumberChange("def")}
                />
              </div>
            </Wrapper>
            <Wrapper title="Scale">
              <div className="flex gap-touch h-editor">
                <InputSelection<Comparator>
                  options={[
                    { value: "less", title: "<" },
                    { value: "equal-less", title: "<=" },
                    { value: "equal", title: "=" },
                    { value: "equal-greater", title: ">=" },
                    { value: "greater", title: ">" },
                  ]}
                  active={scale?.[1]}
                  setActive={handleSignChange("scale")}
                />
                <InputNumber
                  className="h-full aspect-square w-editor"
                  value={scale?.[0]}
                  onChange={handleNumberChange("scale")}
                />
              </div>
            </Wrapper>
            <Wrapper title="Typelines">
              <InputMultiSelect
                className="bottom-full mb-touch"
                values={typeLines ?? []}
                options={cardTypeLines}
                onChange={handleMultiSelect("typeLines")}
              />
            </Wrapper>
            <Wrapper title="Attribute">
              <Dropdown className="grow">
                <Dropdown.Toggle data-theme="light" className="button-dropdown w-full">
                  {attribute ?? "Select Attribute"}
                </Dropdown.Toggle>
                <Dropdown.Menu className="menu bottom-full mb-touch">
                  {monsterAttributes.map((option) => (
                    <Dropdown.Item key={option} onClick={handleSelectionChange("attribute", option)}>
                      {option}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
            </Wrapper>
          </>
        )}
        <Wrapper title="Archetype">
          <Dropdown className="grow">
            <Dropdown.Toggle data-theme="light" className="button-dropdown w-full">
              {archetype ?? "Select Archetype"}
            </Dropdown.Toggle>
            <Dropdown.Menu className="menu bottom-full mb-touch">
              {archetypeList.map((option) => (
                <Dropdown.Item key={option} onClick={handleSelectionChange("archetype", option)}>
                  {option}
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown>
        </Wrapper>
      </div>
      <button className="button w-full mt-auto" onClick={handleSave}>
        Save Ruleset
      </button>
    </div>
  );
};
