import * as React from "react";

/**
 * Icon Utilities - Material Design 3
 * 
 * Shared utilities for handling icons in M3 components with proper sizing and accessibility.
 */

/**
 * Clones icon elements with proper M3 sizing and accessibility attributes.
 * 
 * This utility ensures consistent icon sizing across all components and automatically
 * hides decorative icons from screen readers.
 * 
 * @param children - React children potentially containing icon components
 * @param size - Icon size in pixels (per M3 spec: 18dp for buttons, 24dp/36dp for FAB)
 * @returns Cloned children with icon props applied
 * 
 * @example
 * ```tsx
 * // In Button component
 * const iconChildren = cloneIconChildren(children, 18);
 * 
 * // In FAB component
 * const iconChildren = cloneIconChildren(children, size === 'large' ? 36 : 24);
 * ```
 */
export function cloneIconChildren(
    children: React.ReactNode,
    size: number
): React.ReactNode {
    return React.Children.map(children, (child) => {
        // Check if child is a valid React element and not a string/primitive
        if (React.isValidElement(child) && child.type && typeof child.type !== 'string') {
            // Clone the icon component with size and accessibility props
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return React.cloneElement(child as any, {
                size,
                "aria-hidden": true // Icons are decorative when paired with text or aria-label
            });
        }
        // Return non-icon children unchanged (text, primitives, etc.)
        return child;
    });
}

/**
 * Type guard to check if an element is an icon component.
 * Useful for conditional rendering logic.
 * 
 * @param child - React child to check
 * @returns True if child is an icon component
 */
export function isIconElement(child: React.ReactNode): boolean {
    return React.isValidElement(child) && !!child.type && typeof child.type !== 'string';
}

/**
 * Checks if children contain any icon elements.
 * 
 * @param children - React children to analyze
 * @returns True if at least one icon element is found
 */
export function hasIcon(children: React.ReactNode): boolean {
    const childrenArray = React.Children.toArray(children);
    return childrenArray.some(isIconElement);
}

/**
 * Checks if children contain any text content.
 * 
 * @param children - React children to analyze
 * @returns True if text content is found
 */
export function hasText(children: React.ReactNode): boolean {
    const childrenArray = React.Children.toArray(children);
    return childrenArray.some(
        child => typeof child === 'string' ||
            typeof child === 'number' ||
            (React.isValidElement(child) && typeof child.type === 'string')
    );
}
