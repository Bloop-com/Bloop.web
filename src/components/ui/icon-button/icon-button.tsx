"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { iconButtonVariants } from "./variants";
import { stateLayer } from "./state-layer";
import { rippleEffect } from "./ripple";

/**
 * Icon Button Component - Material Design 3
 * 
 * A compact button for actions with a single icon. Supports multiple variants,
 * sizes, and shapes according to M3 specifications.
 * 
 * @example
 * ```tsx
 * <IconButton aria-label="Add to favorites" variant="filled">
 *   <Icon name="favorite" />
 * </IconButton>
 * ```
 * 
 * @accessibility
 * - **REQUIRED**: Must include `aria-label`, `aria-labelledby`, or `title` for screen readers
 * - Toggle buttons automatically get `aria-pressed` attribute
 * - Icons are hidden from screen readers via `aria-hidden="true"`
 * 
 * @see https://m3.material.io/components/icon-buttons
 */
export interface IconButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /** Visual style variant - affects colors and background */
    variant?: keyof typeof iconButtonVariants;
    /** Button and icon size - 'xs' (32px) does not meet WCAG AAA (48px required) */
    size?: "xs" | "s" | "m" | "l" | "xl";
    /** Shape style - 'round' (circle) or 'square' (rounded rectangle) */
    shape?: "round" | "square";
    /** Width variation - 'narrow', 'standard' (1:1), or 'wide' (pill) */
    buttonWidth?: "narrow" | "standard" | "wide";
    /** Toggle state for toggle buttons - when set, adds aria-pressed */
    selected?: boolean;
    /** Icon element - will be automatically sized and hidden from screen readers */
    children: React.ReactNode;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
    ({ className, variant = "standard", size = "s", shape = "round", buttonWidth = "standard", selected, children, ...props }, ref) => {

        // Development warning for missing accessible label
        React.useEffect(() => {
            if (process.env.NODE_ENV === 'development') {
                const hasLabel = props['aria-label'] || props['aria-labelledby'] || props.title;
                if (!hasLabel) {
                    console.warn(
                        'IconButton: Missing accessible label. Please add aria-label, aria-labelledby, or title attribute.\n' +
                        'Screen readers need this to identify the button purpose.\n' +
                        'Example: <IconButton aria-label="Add to favorites">...</IconButton>'
                    );
                }
            }
        }, [props]);

        // M3 Expressive Sizes (Container & Icon)
        const sizeStyles = {
            xs: { container: "h-8", icon: 16 },
            s: { container: "h-10", icon: 24 }, // Default (40dp)
            m: { container: "h-12", icon: 24 }, // 48dp
            l: { container: "h-16", icon: 32 }, // 64dp
            xl: { container: "h-20", icon: 40 }, // 80dp
        };

        // M3 Expressive Widths (based on height)
        const getWidthClass = (hClass: string) => {
            if (buttonWidth === "standard") return hClass.replace("h-", "w-"); // e.g. w-10
            if (buttonWidth === "narrow") {
                // Calculation: slightly narrower? M3 guidelines usually imply specific ratios or fewer px.
                // For simplicity/standard implementation:
                // Standard = 1:1. Narrow isn't typically standard for icon buttons unless oval.
                // Let's assume narrow reduces width by one step or strict styles.
                // However, M3 Expressive usually means:
                // Narrow: width < height (Oval vertical) - rare?
                // Wide: width > height (Oval horizontal) - common.
                // Let's implement width styles relative to height.
                switch (size) {
                    case "xs": return "w-6";
                    case "s": return "w-8";
                    case "m": return "w-10";
                    case "l": return "w-12";
                    case "xl": return "w-16";
                }
            }
            if (buttonWidth === "wide") {
                switch (size) {
                    case "xs": return "w-12";
                    case "s": return "w-16";
                    case "m": return "w-20";
                    case "l": return "w-24";
                    case "xl": return "w-32";
                }
            }
            return hClass.replace("h-", "w-");
        };


        const config = sizeStyles[size] || sizeStyles.s;
        const widthClass = getWidthClass(config.container);

        // M3 Base Styles
        // Shape: Square = rounded-2xl (approx for M3 extra small to medium), rounded-[28px] for large?
        // Let's use `rounded-2xl` for square as a safe "superellipse" look or `rounded-lg` for smaller.
        // Round = `rounded-full`.
        const shapeClass = shape === "round" ? "rounded-full" : "rounded-2xl";

        const base = `
      inline-flex items-center justify-center
      ${shapeClass}
      ${config.container} ${widthClass}
      p-0
      text-[${config.icon}px]
      disabled:opacity-38 disabled:pointer-events-none
      transition-all duration-short2 ease-emphasized
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
      forced-colors:border forced-colors:border-[ButtonText]  /* High contrast mode support */
    `;

        // Determine styles based on variant and selected state
        const getVariantClasses = () => {
            // Normal Button (Not a toggle)
            if (selected === undefined) {
                return iconButtonVariants[variant];
            }

            // Toggle Button Logic
            if (selected) {
                // SELECTED State
                switch (variant) {
                    case "filled":
                        return "bg-primary text-on-primary";
                    case "tonal":
                        return "bg-secondary-container text-on-secondary-container";
                    case "outlined":
                        // Selected Outlined -> Inverse Surface (M3)
                        return "bg-inverse-surface text-inverse-on-surface border-0";
                    case "standard":
                    default:
                        return "text-primary bg-transparent";
                }
            } else {
                // UNSELECTED State (Toggle off)
                switch (variant) {
                    case "filled":
                        return "bg-surface-container-highest text-primary";
                    case "tonal":
                        return "bg-surface-container-highest text-on-surface-variant";
                    case "outlined":
                        return "border border-outline text-on-surface-variant bg-transparent";
                    case "standard":
                    default:
                        return "text-on-surface-variant bg-transparent";
                }
            }
        };


        return (
            <button
                ref={ref}
                className={cn(
                    base,
                    stateLayer,
                    rippleEffect,
                    getVariantClasses(),
                    className
                )}
                aria-pressed={selected !== undefined ? selected : undefined}
                {...props}
            >
                {/* Pass size to Icon if it's a valid React Element and doesn't have size prop set?
                 Actually, our Icon accepts generic props. We can just clone element or rely on font-size.
                 The Icon component uses font-size style, so text-[size]px on parent works if Icon uses em/inherit or if we pass it explicitly.
                 Our Icon component takes `size` prop which defaults to 24.
                 Ideally we should pass the size down.
             */}
                {React.Children.map(children, (child) => {
                    if (React.isValidElement(child)) {
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        return React.cloneElement(child as any, {
                            size: config.icon,
                            "aria-hidden": "true"
                        });
                    }
                    return child;
                })}
            </button>
        );
    }
);

IconButton.displayName = "IconButton";
