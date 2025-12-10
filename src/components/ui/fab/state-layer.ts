/**
 * FAB State Layer - Material Design 3
 * 
 * Enhanced state layer for FABs with higher opacity values
 * than standard buttons, as per M3 specifications.
 * 
 * FABs use enhanced state layers:
 * - Hover: 0.12 (vs 0.08 for buttons)
 * - Active: 0.16 (vs 0.12 for buttons)
 * - Focus: 0.12
 */

export const fabStateLayer = `
  relative
  after:absolute after:inset-0 after:rounded-[inherit]
  after:bg-current after:opacity-0
  after:transition-opacity after:duration-short1
  after:pointer-events-none
  hover:after:opacity-[0.12]
  active:after:opacity-[0.16]
  focus-visible:after:opacity-[0.12]
`;
