/**
 * The homepage is laid out on a CSS grid of 16-unit modules, where one unit
 * is one pixel of the 1728 × 1117 Figma frame scaled to the viewport
 * (`--u`). `at()` turns a Figma position into a grid placement, so the
 * markup can say "x 653, y 212, 1075 wide" and land on the grid.
 */
export const MODULE = 16;

export const at = (x: number, y: number, w: number) => {
  const col = Math.round(x / MODULE);
  const row = Math.round(y / MODULE);
  const span = Math.max(1, Math.round(w / MODULE));
  const rules = [
    `grid-column:${Math.max(col, 0) + 1} / span ${span}`,
    `grid-row:${Math.max(row, 0) + 1}`,
  ];
  // Anything drawn above or left of the frame bleeds off it.
  if (row < 0) rules.push(`margin-top:calc(var(--u) * ${row * MODULE})`);
  if (col < 0) rules.push(`margin-left:calc(var(--u) * ${col * MODULE})`);
  return rules.join(";");
};

/** Number of grid columns needed for a canvas this many units wide. */
export const columns = (width: number) => Math.ceil(width / MODULE);
