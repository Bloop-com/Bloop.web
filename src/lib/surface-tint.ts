import * as React from "react";

/**
 * Surface Tint Utilities - Material Design 3
 * 
 * Utilities for applying surface tint overlays to elevated components.
 * 
 * Per M3 spec, elevated surfaces receive a subtle tint using the surface-tint color
 * at an opacity proportional to the elevation level (typically 5% per level).
 * 
 * @see https://m3.material.io/styles/elevation/applying-elevation
 */

/**
 * Generates surface tint overlay styles for elevated components.
 * 
 * The tint overlay is applied as a linear-gradient background image,
 * allowing it to combine with other background colors.
 * 
 * @param elevationLevel - Elevation level (0-5) matching M3 elevation system
 * @returns CSS-in-JS style object with tint overlay background
 * 
 * @example
 * ```tsx
 * // In FAB component with elevation level 3
 * <button style={getSurfaceTint(3)}>
 *   <Icon name="add" />
 * </button>
 * 
 * // In elevated button (elevation level 1)
 * <button style={getSurfaceTint(1)}>
 *   Save
 * </button>
 * ```
 */
export function getSurfaceTint(elevationLevel: number): React.CSSProperties {
    // Clamp elevation to valid range (0-5)
    const level = Math.max(0, Math.min(5, elevationLevel));

    // Calculate opacity: 5% per elevation level (0 = 0%, 5 = 25%)
    // This creates a subtle tint that increases with elevation
    const opacity = level * 0.05;

    // If no elevation, return empty style
    if (level === 0 || opacity === 0) {
        return {};
    }

    // Return CSS custom property based gradient
    // Uses var(--md-sys-color-surface-tint) from tokens
    return {
        backgroundImage: `linear-gradient(rgba(var(--md-sys-color-surface-tint-rgb), ${opacity}), rgba(var(--md-sys-color-surface-tint-rgb), ${opacity}))`
    };
}

/**
 * Generates Tailwind-compatible class names for surface tint overlays.
 * 
 * Note: This requires the RGB values to be available as CSS custom properties.
 * You may need to add --md-sys-color-surface-tint-rgb to your tokens.css
 * 
 * @param elevationLevel - Elevation level (0-5)
 * @returns Empty string (tint applied via inline styles is more reliable)
 * 
 * @deprecated Use getSurfaceTint() with inline styles instead
 */
export function getSurfaceTintClass(elevationLevel: number): string {
    // For now, return empty string as Tailwind doesn't easily support
    // CSS custom property based gradients with dynamic opacity
    // Inline styles (getSurfaceTint) are more reliable
    return "";
}

/**
 * Checks if a component should have surface tint based on elevation.
 * 
 * @param elevationLevel - Elevation level to check
 * @returns True if tint should be applied
 */
export function shouldApplySurfaceTint(elevationLevel: number): boolean {
    return elevationLevel > 0 && elevationLevel <= 5;
}
