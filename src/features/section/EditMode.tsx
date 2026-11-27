import {
  archetypeList,
  cardTypeLines,
  monsterAttributes,
  randomizerCategories,
  typeOptions,
} from "@/constants/constants";
import { Randomizer } from "@/interfaces/interfaces";
import { MainContext } from "@/stores/useMain";
import { useContext, useState } from "react";

interface EditModeProps {
  initialValue: Randomizer;
  sectionId: string;
  type: (typeof randomizerCategories)[number];
  closeEditor: () => void;
}

export const EditMode = ({ initialValue, type, sectionId, closeEditor }: EditModeProps) => {
  const [payload, setPayload] = useState<Randomizer>(initialValue);
  const { updateRandomizer } = useContext(MainContext);

  const handleSave = () => {
    updateRandomizer(sectionId, payload);
    closeEditor();
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <div>
        <label>qty</label>
        <input
          className="w-full border border-black"
          value={payload.quantity ?? 0}
          onChange={(e) =>
            setPayload((prev) => ({ ...prev, quantity: parseInt(e.target.value.replace(/[^0-9]/g, "")) }))
          }
        />
      </div>
      <div>
        <label>text</label>
        <input
          className="w-full border border-black"
          value={payload.requirements.text ?? ""}
          onChange={(e) =>
            setPayload((prev) => ({ ...prev, requirements: { ...prev.requirements, text: e.target.value } }))
          }
        />
      </div>
      <div>
        <label>archetype</label>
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
        <label>type</label>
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
