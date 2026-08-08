export const colors = {
  background: "#0b1020",
  surface: "#141b2d",
  primary: "#7dd3c7",
  onSurface: "#e8eef7",
  muted: "#8b9bb4",
} as const;

export function formatProductName(name: string): string {
  return name.trim() || "Locus";
}
