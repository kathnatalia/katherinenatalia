/**
 * Site color palette — five playful brand colors, mixed and matched across
 * sections, project accents, and highlights.
 */
export const PALETTE = {
  blue: "#99B7F5",
  green: "#267F53",
  orange: "#F5793B",
  pink: "#F296BD",
  yellow: "#FCCA59",
} as const;

export const INK = "#1b1916";
export const PAPER = "#f6f4ef";

/**
 * Pick the text color (ink or paper) that contrasts best against a given
 * background hex — so highlight boxes stay readable on any palette color.
 */
export function readableText(hex: string): string {
  const h = hex.replace("#", "");
  const ch = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  const L = 0.2126 * lin(ch[0]) + 0.7152 * lin(ch[1]) + 0.0722 * lin(ch[2]);
  const onDark = (L + 0.05) / (0.012 + 0.05); // contrast vs ink
  const onLight = (0.93 + 0.05) / (L + 0.05); // contrast vs paper
  return onDark >= onLight ? INK : PAPER;
}
