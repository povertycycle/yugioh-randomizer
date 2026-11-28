import { InputNumber } from "@/components/input/InputNumber";
import { InputText } from "@/components/input/InputText";
import { archetypeList, cardTypeLines, monsterAttributes, typeOptions } from "@/constants/constants";
import { Section } from "@/interfaces/interfaces";
import { MainContext } from "@/stores/useMain";
import { useContext, useState } from "react";
import styles from "./edit-mode.module.css";

interface EditModeProps {
  initialValue: Section;
}

export const EditMode = ({ initialValue }: EditModeProps) => {
  const type = initialValue.type;
  const [payload, setPayload] = useState<Section>({
    ...initialValue,
    requirements: {
      ...initialValue.requirements,
      type: typeOptions[type],
      dateRange: [new Date(2004, 1), new Date(2008, 1)],
    },
  });

  /**
   * save
   */
  const { updateSection } = useContext(MainContext);
  const handleSave = () => updateSection(initialValue.id, payload);

  /**
   * setters
   */
  const handleQuantityChange = (value: number) => setPayload((prev) => ({ ...prev, quantity: value }));
  const handleTextChange = (value: string) =>
    setPayload((prev) => ({ ...prev, requirements: { ...prev.requirements, text: value } }));
  const handleNumberChange = (key: keyof Section["requirements"]) => (value: number) =>
    setPayload((prev) => ({ ...prev, requirements: { ...prev.requirements, [key]: value } }));

  return (
    <div className={styles.container}>
      <div className="flex gap-2 items-center">
        <label>
          <i className="ri-archive-stack-line" />
        </label>
        <InputNumber value={payload.quantity} onChange={handleQuantityChange} />
      </div>
      <div>
        <label>Text</label>
        <InputText value={payload.requirements.text} onChange={handleTextChange} />
      </div>
      <div>
        <label>Archetype</label>
        <select
          name="archetype"
          onChange={(e) =>
            setPayload((prev) => ({ ...prev, requirements: { ...prev.requirements, archetype: e.target.value } }))
          }
        >
          {archetypeList.map((archetype) => (
            <option key={archetype} value={archetype}>
              {archetype}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label>Type</label>
        <select
          name="type"
          multiple
          onChange={(e) => {
            const options = [...e.target.selectedOptions];
            const values = options.map((option) => option.value);
            setPayload((prev) => ({ ...prev, requirements: { ...prev.requirements, type: values } }));
          }}
        >
          {typeOptions[type].map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      {(type === "monster" || type === "extra") && (
        <>
          <div>
            <label>level</label>
            <input
              className="w-full border border-black"
              value={payload.requirements.level?.[0] ?? 0}
              onChange={(e) =>
                setPayload((prev) => ({
                  ...prev,
                  requirements: {
                    ...prev.requirements,
                    level: [parseInt(e.target.value.replace(/[^0-9]/g, "")), prev.requirements.level?.[1] ?? "equal"],
                  },
                }))
              }
            />
            <div>
              {(
                [
                  { value: "less", icon: "<" },
                  { value: "equal-less", icon: "<=" },
                  { value: "equal", icon: "=" },
                  { value: "equal-greater", icon: ">=" },
                  { value: "greater", icon: ">" },
                ] as { value: Comparator; icon: string }[]
              ).map(({ value, icon }) => (
                <button
                  className="w-8 h-8 bg-black text-white rounded-sm"
                  onClick={() =>
                    setPayload((prev) => ({
                      ...prev,
                      requirements: { ...prev.requirements, level: [prev.requirements.level?.[0] ?? 0, value] },
                    }))
                  }
                  key={value}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label>scale</label>
            <input
              className="w-full border border-black"
              value={payload.requirements.scale?.[0] ?? 0}
              onChange={(e) =>
                setPayload((prev) => ({
                  ...prev,
                  requirements: {
                    ...prev.requirements,
                    scale: [parseInt(e.target.value.replace(/[^0-9]/g, "")), prev.requirements.scale?.[1] ?? "equal"],
                  },
                }))
              }
            />
            <div>
              {(
                [
                  { value: "less", icon: "<" },
                  { value: "equal-less", icon: "<=" },
                  { value: "equal", icon: "=" },
                  { value: "equal-greater", icon: ">=" },
                  { value: "greater", icon: ">" },
                ] as { value: Comparator; icon: string }[]
              ).map(({ value, icon }) => (
                <button
                  className="w-8 h-8 bg-black text-white rounded-sm"
                  onClick={() =>
                    setPayload((prev) => ({
                      ...prev,
                      requirements: { ...prev.requirements, scale: [prev.requirements.scale?.[0] ?? 0, value] },
                    }))
                  }
                  key={value}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label>atk</label>
            <input
              className="w-full border border-black"
              value={payload.requirements.atk?.[0] ?? 0}
              onChange={(e) =>
                setPayload((prev) => ({
                  ...prev,
                  requirements: {
                    ...prev.requirements,
                    atk: [parseInt(e.target.value.replace(/[^0-9]/g, "")), prev.requirements.atk?.[1] ?? "equal"],
                  },
                }))
              }
            />
            <div>
              {(
                [
                  { value: "less", icon: "<" },
                  { value: "equal-less", icon: "<=" },
                  { value: "equal", icon: "=" },
                  { value: "equal-greater", icon: ">=" },
                  { value: "greater", icon: ">" },
                ] as { value: Comparator; icon: string }[]
              ).map(({ value, icon }) => (
                <button
                  className="w-8 h-8 bg-black text-white rounded-sm"
                  onClick={() =>
                    setPayload((prev) => ({
                      ...prev,
                      requirements: { ...prev.requirements, scale: [prev.requirements.scale?.[0] ?? 0, value] },
                    }))
                  }
                  key={value}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label>def</label>
            <input
              className="w-full border border-black"
              value={payload.requirements.def?.[0] ?? 0}
              onChange={(e) =>
                setPayload((prev) => ({
                  ...prev,
                  requirements: {
                    ...prev.requirements,
                    def: [parseInt(e.target.value.replace(/[^0-9]/g, "")), prev.requirements.def?.[1] ?? "equal"],
                  },
                }))
              }
            />
            <div>
              {(
                [
                  { value: "less", icon: "<" },
                  { value: "equal-less", icon: "<=" },
                  { value: "equal", icon: "=" },
                  { value: "equal-greater", icon: ">=" },
                  { value: "greater", icon: ">" },
                ] as { value: Comparator; icon: string }[]
              ).map(({ value, icon }) => (
                <button
                  className="w-8 h-8 bg-black text-white rounded-sm"
                  onClick={() =>
                    setPayload((prev) => ({
                      ...prev,
                      requirements: { ...prev.requirements, scale: [prev.requirements.scale?.[0] ?? 0, value] },
                    }))
                  }
                  key={value}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label>attribute</label>
            <select
              name="type"
              onChange={(e) =>
                setPayload((prev) => ({
                  ...prev,
                  requirements: {
                    ...prev.requirements,
                    attribute: e.target.value as (typeof monsterAttributes)[number],
                  },
                }))
              }
            >
              {monsterAttributes.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label>typeLines</label>
            <select
              name="type"
              onChange={(e) => {
                const options = [...e.target.selectedOptions];
                const values = options.map((option) => option.value) as (typeof cardTypeLines)[number][];
                setPayload((prev) => ({ ...prev, requirements: { ...prev.requirements, typeLines: values } }));
              }}
            >
              {cardTypeLines.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </>
      )}
      <button onClick={handleSave}>Save</button>
    </div>
  );
};
