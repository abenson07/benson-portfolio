/**
 * A torn paper edge as a clip-path polygon. The same teeth on every build,
 * so the edge never jumps between renders.
 */
export const torn = ({
  edge = "top",
  teeth = 56,
  depth = 0.9,
  seed = 7,
}: {
  /** Which edge is torn. */
  edge?: "top" | "bottom";
  /** Number of points along the edge. */
  teeth?: number;
  /** Deepest tooth, in rem. */
  depth?: number;
  /** Changes the pattern. */
  seed?: number;
} = {}) => {
  const points: string[] = [];
  for (let i = 0; i <= teeth; i++) {
    const x = ((i / teeth) * 100).toFixed(2);
    const r = (((i + seed) * 73) % 13) / 12;
    const y = (r * depth).toFixed(2);
    points.push(edge === "top" ? `${x}% ${y}rem` : `${x}% calc(100% - ${y}rem)`);
  }
  return edge === "top"
    ? `polygon(${points.join(", ")}, 100% 100%, 0% 100%)`
    : `polygon(0% 0%, 100% 0%, ${points.reverse().join(", ")})`;
};
