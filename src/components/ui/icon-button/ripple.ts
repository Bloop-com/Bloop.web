/**
 * M3 Ripple Effect Utility
 * 
 * CSS-based ripple animation for touch feedback on icon buttons.
 * Lightweight implementation without external dependencies.
 */

export const rippleEffect = `
  relative overflow-hidden
  before:absolute before:inset-0
  before:bg-current before:opacity-0
  before:scale-0 before:rounded-full
  before:transition-all before:duration-[600ms] before:ease-out
  before:pointer-events-none
  active:before:scale-[2.5] active:before:opacity-20
`;
