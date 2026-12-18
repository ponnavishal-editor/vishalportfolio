/** The ten brand colours. `on` is the text colour that stays readable on top. */
const cream = "#f4ecdc", espresso = "#2c1310";

export const palette = {
  navy: { hex: "#17233f", on: cream },
  ivory: { hex: cream, on: espresso },
  charcoal: { hex: "#303338", on: cream },
  burgundy: { hex: "#661626", on: cream },
  forest: { hex: "#1e3b2d", on: cream },
  camel: { hex: "#c79f6d", on: espresso },
  taupe: { hex: "#ab9a8b", on: espresso },
  slate: { hex: "#4c627d", on: cream },
  oxblood: { hex: "#3d1a16", on: cream },
  white: { hex: "#ffffff", on: espresso },
} as const;

export type Colour = keyof typeof palette;
export const colours = Object.keys(palette) as Colour[];
export const swatch = (c: Colour) => ({ backgroundColor: palette[c].hex, color: palette[c].on });
