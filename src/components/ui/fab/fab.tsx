"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { fabStateLayer } from "./state-layer";
import { rippleEffect } from "../button/ripple";

/**
 * Floating Action Button (FAB) - Material Design 3
 * 
 * Primary action button for the most important action on screen.
 * Typically positioned in the bottom-right corner.
 * 
 * @example
 * ```tsx
 * <FAB aria-label="Create new" size="medium">
 *   <Icon name="add" />
 * </FAB>
 * 
 * <FAB variant="extended" aria-label="Create new item">
 *   <Icon name="add" />
 *   Create New
 * </FAB>
 * ```
 * 
 * @accessibility
 * - **REQUIRED**: Must include `aria-label` for screen readers
 * - Icon is automatically hidden from screen readers
 * 
 * @see https://m3.material.io/components/floating-action-button
 */
export interface FABProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /** Size variant - determines container and icon dimensions */
    size?: "small" | "medium" | "large";
    /** Variant type - 'standard' (icon only) or 'extended' (icon + label) */
    variant?: "standard" | "extended";
    /** Visual style - 'primary' (default), 'secondary', 'tertiary', or 'surface' */
    color?: "primary" | "secondary" | "tertiary" | "surface";
    /** Lowered elevation for less emphasis */
    lowered?: boolean;
    /** Content - Icon for standard, Icon + Text for extended */
    children: React.ReactNode;
}

export const FAB = React.forwardRef<HTMLButtonElement, FABProps>(
    ({ className, size = "medium", variant = "standard", color = "primary", lowered = false, children, ...props }, ref) => {

        // Development warning for missing accessible label
        React.useEffect(() => {
            if (process.env.NODE_ENV === 'development') {
                const hasLabel = props['aria-label'] || props['aria-labelledby'] || props.title;
                if (!hasLabel) {
                    console.warn(
                        'FAB: Missing accessible label. Please add aria-label, aria-labelledby, or title attribute.\n' +
                        'Screen readers need this to identify the button purpose.\n' +
                        'Example: <FAB aria-label="Create new">...</FAB>'
                    );
                }
            }
        }, [props]);

        // Size configurations
        const sizeStyles = {
            small: variant === "extended"
                ? "h-10 px-4 gap-2 rounded-m" // Extended small: 40dp height
                : "h-10 w-10 rounded-m", // Standard small: 40dp circle
            medium: variant === "extended"
                ? "h-14 px-4 gap-3 rounded-l" // Extended medium: 56dp height  
                : "h-14 w-14 rounded-l", // Standard medium: 56dp circle
            large: variant === "extended"
                ? "h-24 px-4 gap-4 rounded-xl" // Extended large: 96dp height, 16dp padding
                : "h-24 w-24 rounded-xl", // Standard large: 96dp circle
        };

        const iconSizes = {
            small: 24,
            medium: 24,
            large: 36,
        };

        // Color styles
        const colorStyles = {
            primary: "bg-primary-container text-on-primary-container",
            secondary: "bg-secondary-container text-on-secondary-container",
            tertiary: "bg-tertiary-container text-on-tertiary-container",
            surface: "bg-surface-container-high text-primary",
        };

        // Elevation (FAB uses higher elevation than buttons)
        const elevation = lowered ? "shadow-e1 hover:shadow-e2" : "shadow-e3 hover:shadow-e4";

        const base = `
            inline-flex items-center justify-center
            font-medium text-label-large
            disabled:opacity-38 disabled:pointer-events-none
            transition-all duration-short2 ease-emphasized
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
            forced-colors:border forced-colors:border-[ButtonText]
        `;

        return (
            <button
                ref={ref}
                className={cn(
                    base,
                    sizeStyles[size],
                    colorStyles[color],
                    elevation,
                    fabStateLayer,
                    rippleEffect,
                    className
                )}
                {...props}
            >
                {React.Children.map(children, (child) => {
                    if (React.isValidElement(child) && child.type && typeof child.type !== 'string') {
                        // Clone Icon element with size and aria-hidden
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        return React.cloneElement(child as any, {
                            size: iconSizes[size],
                            "aria-hidden": "true"
                        });
                    }
                    return child;
                })}
            </button>
        );
    }
);

FAB.displayName = "FAB";
