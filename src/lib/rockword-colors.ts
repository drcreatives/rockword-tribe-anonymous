export const rockwordColors = {
  // Neutrals
  ink: "#141414",
  white: "#FEFEFE",
  cloud: "#F8FBFC",

  // Purple theme
  "lavender-1": "#DCC7EE",
  "lavender-2": "#D2B8EA",
  purple: "#8956CB",
  "lavender-shadow": "#C1A5DC",

  // Blue theme
  blue: "#4F95D0",
  "sky-mid": "#79B8DD",
  "sky-1": "#B4DBEE",
  mist: "#DAEDF5",

  // Red theme
  red: "#DF1D2D",
  coral: "#FC664F",
  "deep-red": "#B20E23",
  maroon: "#7B1920",
  "warm-highlight": "#FB9474",

  // Material accents
  wood: "#793815",
  "shadow-brown": "#2F1714",
} as const;

export type RockwordColorKey = keyof typeof rockwordColors;
