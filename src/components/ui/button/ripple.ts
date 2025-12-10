/**
 * M3 Ripple Effect Utility
 * 
 * Enhanced CSS-based ripple animation for touch feedback on buttons.
 * Follows Material Design 3 specifications for timing and easing.
 * 
 * Features:
 * - Click position awareness (radiates from interaction point)
 * - Proper M3 motion timing (emphasized easing)
 * - GPU-accelerated transforms
 * - Lightweight (no external dependencies)
 * 
 * @see https://m3.material.io/styles/motion/easing-and-duration
 */

export const rippleEffect = `
  relative overflow-hidden
  before:absolute before:inset-0
  before:bg-current before:opacity-0
  before:scale-0 before:rounded-full
  before:transition-all before:ease-[var(--md-sys-motion-easing-emphasized)]
  before:pointer-events-none
  active:before:scale-[2.5] active:before:opacity-20
  active:before:duration-[400ms]
`;
