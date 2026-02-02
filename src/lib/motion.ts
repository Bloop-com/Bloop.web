/**
 * Material Design 3 Expressive Motion Utilities
 * 
 * Based on M3 Motion Guidelines:
 * https://m3.material.io/styles/motion/overview
 * 
 * Expressive motion is more dramatic and attention-grabbing,
 * using emphasized easing and longer durations.
 */

import { type Transition, type Variants } from "framer-motion";

// ============================================
// M3 Duration Tokens
// ============================================

export const M3_DURATION = {
    // Short durations for simple, small changes
    short1: 0.05,   // 50ms
    short2: 0.1,    // 100ms
    short3: 0.15,   // 150ms
    short4: 0.2,    // 200ms

    // Medium durations for standard transitions
    medium1: 0.25,  // 250ms
    medium2: 0.3,   // 300ms
    medium3: 0.35,  // 350ms
    medium4: 0.4,   // 400ms

    // Long durations for complex or expressive transitions
    long1: 0.45,    // 450ms
    long2: 0.5,     // 500ms
    long3: 0.55,    // 550ms
    long4: 0.6,     // 600ms

    // Extra long for very expressive animations
    extraLong1: 0.7,   // 700ms
    extraLong2: 0.8,   // 800ms
    extraLong3: 0.9,   // 900ms
    extraLong4: 1.0,   // 1000ms
} as const;

// ============================================
// M3 Easing Curves
// ============================================

// Standard easing - for most UI transitions
export const M3_EASING = {
    // Standard - subtle, quick
    standard: [0.2, 0, 0, 1],
    standardDecelerate: [0, 0, 0, 1],
    standardAccelerate: [0.3, 0, 1, 1],

    // Emphasized - expressive, attention-grabbing
    emphasized: [0.2, 0, 0, 1],
    emphasizedDecelerate: [0.05, 0.7, 0.1, 1],
    emphasizedAccelerate: [0.3, 0, 0.8, 0.15],

    // Legacy support
    linear: [0, 0, 1, 1],
} as const;

// ============================================
// Framer Motion Transition Presets
// ============================================

export const m3Transitions = {
    // Standard transitions
    standard: {
        duration: M3_DURATION.medium2,
        ease: M3_EASING.standard,
    } as Transition,

    standardDecelerate: {
        duration: M3_DURATION.medium2,
        ease: M3_EASING.standardDecelerate,
    } as Transition,

    standardAccelerate: {
        duration: M3_DURATION.medium1,
        ease: M3_EASING.standardAccelerate,
    } as Transition,

    // Emphasized/Expressive transitions
    emphasized: {
        duration: M3_DURATION.long2,
        ease: M3_EASING.emphasized,
    } as Transition,

    emphasizedDecelerate: {
        duration: M3_DURATION.long2,
        ease: M3_EASING.emphasizedDecelerate,
    } as Transition,

    emphasizedAccelerate: {
        duration: M3_DURATION.medium4,
        ease: M3_EASING.emphasizedAccelerate,
    } as Transition,

    // Spring presets for expressive motion
    expressiveSpring: {
        type: "spring",
        stiffness: 300,
        damping: 25,
        mass: 1,
    } as Transition,

    bouncySpring: {
        type: "spring",
        stiffness: 400,
        damping: 20,
        mass: 0.8,
    } as Transition,

    gentleSpring: {
        type: "spring",
        stiffness: 200,
        damping: 30,
        mass: 1.2,
    } as Transition,
} as const;

// ============================================
// Common Animation Variants
// ============================================

// Fade in/out
export const fadeVariants: Variants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
};

// Slide up with fade
export const slideUpVariants: Variants = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -12 },
};

// Slide down with fade
export const slideDownVariants: Variants = {
    initial: { opacity: 0, y: -24 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 24 },
};

// Scale with fade (for dialogs, popovers)
export const scaleVariants: Variants = {
    initial: { opacity: 0, scale: 0.92 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.92 },
};

// Expressive scale (more dramatic)
export const expressiveScaleVariants: Variants = {
    initial: { opacity: 0, scale: 0.85, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.85, y: -10 },
};

// Slide left exit (for deletions)
export const slideLeftExitVariants: Variants = {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -80, scale: 0.9 },
};

// Container variants for staggered children
export const staggerContainerVariants: Variants = {
    initial: { opacity: 0 },
    animate: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05,
            delayChildren: 0.1,
        },
    },
    exit: {
        opacity: 0,
        transition: {
            staggerChildren: 0.03,
            staggerDirection: -1,
        },
    },
};

// List item variants (for use with stagger container)
export const listItemVariants: Variants = {
    initial: { opacity: 0, y: 12, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -8, scale: 0.96 },
};

// ============================================
// Hover/Tap Animation Props
// ============================================

export const m3HoverTap = {
    // Subtle hover effect
    subtle: {
        whileHover: { scale: 1.02 },
        whileTap: { scale: 0.98 },
        transition: m3Transitions.standard,
    },

    // Standard button hover
    button: {
        whileHover: { scale: 1.05 },
        whileTap: { scale: 0.95 },
        transition: m3Transitions.standard,
    },

    // Expressive hover (for icons, emojis)
    expressive: {
        whileHover: { scale: 1.15, rotate: 5 },
        whileTap: { scale: 0.9 },
        transition: m3Transitions.expressiveSpring,
    },

    // Bouncy hover
    bouncy: {
        whileHover: { scale: 1.1 },
        whileTap: { scale: 0.85 },
        transition: m3Transitions.bouncySpring,
    },

    // Lift effect (elevation change simulation)
    lift: {
        whileHover: { y: -4, scale: 1.02 },
        whileTap: { y: 0, scale: 0.98 },
        transition: m3Transitions.expressiveSpring,
    },
};

// ============================================
// Utility Functions
// ============================================

/**
 * Creates a staggered delay for list items
 */
export function staggerDelay(index: number, baseDelay = 0.05): number {
    return index * baseDelay;
}

/**
 * Creates a flash animation for highlighting
 */
export function createFlashAnimation(color: string, duration = M3_DURATION.long2) {
    return {
        backgroundColor: ["rgba(0, 0, 0, 0)", color, "rgba(0, 0, 0, 0)"],
        transition: { duration, ease: M3_EASING.emphasized },
    };
}

/**
 * M3 Primary color flash for edit highlights
 */
export const primaryFlashAnimation = {
    backgroundColor: ["rgba(0, 0, 0, 0)", "rgba(136, 57, 239, 0.25)", "rgba(0, 0, 0, 0)"],
};
