/**
 * State Layer Utilities - Material Design 3
 * 
 * Utilities for applying consistent state layer effects using M3 opacity tokens.
 * 
 * M3 defines specific opacity values for different interaction states:
 * - Hover: 8% (0.08)
 * - Focus: 12% (0.12)
 * - Pressed: 12% (0.12)
 * - Dragged: 16% (0.16)
 * 
 * @see https://m3.material.io/foundations/interaction/states/state-layers
 */

export type StateLayerColor =
    | "primary"
    | "on-primary"
    | "secondary"
    | "on-secondary"
    | "tertiary"
    | "on-tertiary"
    | "error"
    | "on-error"
    | "surface"
    | "on-surface"
    | "on-surface-variant";

export interface StateLayerClasses {
    hover: string;
    focus: string;
    pressed: string;
    dragged?: string;
}

/**
 * Generates Tailwind class names for state layers using M3 opacity tokens.
 * 
 * This ensures all components use the standardized M3 state layer opacities
 * defined in tokens.css rather than hard-coded opacity values.
 * 
 * @param baseColor - The color to apply state layer to (e.g., 'primary', 'on-surface')
 * @returns Object with class names for hover, focus, pressed states
 * 
 * @example
 * ```tsx
 * const stateClasses = getStateLayerClasses('primary');
 * 
 * <button className={cn(
 *   'bg-surface',
 *   stateClasses.hover,
 *   stateClasses.focus
 * )}>
 *   Click me
 * </button>
 * ```
 */
export function getStateLayerClasses(baseColor: StateLayerColor): StateLayerClasses {
    // For Tailwind, we'll use the color with opacity
    // The opacity values come from our M3 tokens:
    // hover: 8%, focus: 12%, pressed: 12%

    return {
        hover: `hover:bg-${baseColor}/[0.08]`,
        focus: `focus:bg-${baseColor}/[0.12]`,
        pressed: `active:bg-${baseColor}/[0.12]`,
        dragged: `data-[dragged=true]:bg-${baseColor}/[0.16]`
    };
}

/**
 * Generates a unified state layer class string for common use cases.
 * 
 * Combines hover, focus, and pressed states into a single string for convenience.
 * 
 * @param baseColor - The color to apply state layer to
 * @param includeDragged - Whether to include dragged state (default: false)
 * @returns Space-separated class names for all states
 * 
 * @example
 * ```tsx
 * <button className={cn(
 *   'bg-surface-container',
 *   getStateLayerString('on-surface')
 * )}>
 *   Click me
 * </button>
 * ```
 */
export function getStateLayerString(
    baseColor: StateLayerColor,
    includeDragged = false
): string {
    const classes = getStateLayerClasses(baseColor);
    const stateClasses = [classes.hover, classes.focus, classes.pressed];

    if (includeDragged && classes.dragged) {
        stateClasses.push(classes.dragged);
    }

    return stateClasses.join(" ");
}

/**
 * Pre-defined state layer strings for common component colors.
 * Use these for consistency across the design system.
 */
export const STATE_LAYERS = {
    primary: getStateLayerString("primary"),
    onPrimary: getStateLayerString("on-primary"),
    secondary: getStateLayerString("secondary"),
    onSecondary: getStateLayerString("on-secondary"),
    tertiary: getStateLayerString("tertiary"),
    onTertiary: getStateLayerString("on-tertiary"),
    surface: getStateLayerString("surface"),
    onSurface: getStateLayerString("on-surface"),
    onSurfaceVariant: getStateLayerString("on-surface-variant"),
} as const;
