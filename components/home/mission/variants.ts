export type MissionVariant = "swap" | "four" | "reveal" | "ghost";

type VariantConfig = {
  label: string;
  /** Groups stacked in the same spot; each group is a list of lines. */
  beats: string[][];
  /** Scroll distance for the text animation, in vh. */
  textScroll: number;
};

const FULL_STATEMENT = [
  "A jack of all trades, a master of none",
  "Is who you call to get shit done",
];

export const MISSION_VARIANTS: Record<MissionVariant, VariantConfig> = {
  swap: {
    label: "Two lines that swap",
    beats: [[FULL_STATEMENT[0]], [FULL_STATEMENT[1]]],
    textScroll: 200,
  },
  four: {
    label: "Four beats",
    beats: [
      ["A jack of all trades"],
      ["A master of none"],
      ["Is who you call"],
      ["To get shit done"],
    ],
    textScroll: 320,
  },
  reveal: {
    label: "Letter by letter",
    beats: [FULL_STATEMENT],
    textScroll: 160,
  },
  ghost: {
    label: "Letter by letter, from a faint start",
    beats: [FULL_STATEMENT],
    textScroll: 160,
  },
};
