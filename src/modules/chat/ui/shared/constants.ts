/**
 * Chat Module - M3 Motion Tokens
 * Shared Material Design 3 motion constants
 * Used across chat components for consistent animations
 */

export const M3_MOTION = {
    // Durations
    short2: "var(--md-sys-motion-duration-short2)",
    short3: "var(--md-sys-motion-duration-short3)",
    short4: "var(--md-sys-motion-duration-short4)",
    medium1: "var(--md-sys-motion-duration-medium1)",
    medium2: "var(--md-sys-motion-duration-medium2)",
    medium3: "var(--md-sys-motion-duration-medium3)",
    long1: "var(--md-sys-motion-duration-long1)",
    // Easings
    standard: "var(--md-sys-motion-easing-standard)",
    emphasized: "var(--md-sys-motion-easing-emphasized)",
    emphasizedDecel: "var(--md-sys-motion-easing-emphasized-decelerate)",
    emphasizedAccel: "var(--md-sys-motion-easing-emphasized-accelerate)",
} as const;

export type M3MotionToken = keyof typeof M3_MOTION;
