/**
 * Placement on a full-blown slide.
 *
 * Every page of a slide is 12 columns wide and 24 lines tall. Columns are
 * fixed by the page, so a block is placed by its column and span, then hung
 * a number of lines down from the top edge or up from the bottom edge.
 * Below the wide breakpoint the placement is ignored and blocks stack.
 */
export type Place = {
  /** First column, from 1. Page two starts at column 13. */
  col: number;
  /** Columns spanned. */
  span: number;
  /** Lines down from the top edge. */
  top?: number;
  /** Lines up from the bottom edge. */
  bottom?: number;
  /** Lines tall. Without it the block runs to the far edge. */
  rows?: number;
};

const LINES = 24;

export const at = ({ col, span, top, bottom, rows }: Place) => {
  let area: string;
  let align = "start";
  if (bottom !== undefined) {
    const end = LINES + 1 - bottom;
    area = `${rows ? `span ${rows}` : 1} / ${col} / ${end} / span ${span}`;
    align = "end";
  } else {
    const start = (top ?? 0) + 1;
    area = `${start} / ${col} / ${rows ? `span ${rows}` : -1} / span ${span}`;
  }
  return `--area: ${area}; --align: ${align}`;
};
