import properties from "@/constants/properties.json";

/**
 * json
 */
const {
  spellRaces,
  trapRaces,
  attributes,
  typeLines,
  archetypes,
}: {
  spellRaces: string[];
  trapRaces: string[];
  attributes: string[];
  typeLines: string[];
  archetypes: string[];
} = properties;

/**
 * base
 */
export const sectionCategories = ["monster", "spell", "trap", "extra"] as const;

/**
 * type options
 */
export const monsterOptions = ["normal", "effect", "ritual", "normal_pendulum", "effect_pendulum", "ritual_pendulum"];
export const extraOptions = ["link", "fusion", "xyz", "synchro", "fusion_pendulum", "xyz_pendulum", "synchro_pendulum"];
export const spellOptions = spellRaces;
export const trapOptions = trapRaces;
export const typeOptions = {
  monster: monsterOptions,
  spell: spellOptions,
  trap: trapOptions,
  extra: extraOptions,
};

/**
 * properties options
 */
export const monsterAttributes = attributes;
export const cardTypeLines = typeLines;
export const archetypeList = archetypes;
