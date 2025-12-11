"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { buttonColorVariants, elevationVariants } from "./variants";
import { stateLayer } from "./state-layer";
import { rippleEffect } from "./ripple";
import { cloneIconChildren } from "@/lib/icon-utils";
import { getSurfaceTint } from "@/lib/surface-tint";

/**
 * Button Component - Material Design 3
 * 
 * Standard button component with multiple visual variants following M3 design system.
 * 
 * @example
 * ```tsx
 * <Button variant="filled">Save Changes</Button>
 * <Button variant="outlined"><Icon name="add" /> Create New</Button>
 * <Button loading>Processing...</Button>
 * <Button fullWidth>Full Width Button</Button>
 * ```
 * 
 * @see https://m3.material.io/components/buttons
 */
export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /** Visual style variant - affects colors, background, and elevation */
    variant?: keyof typeof buttonColorVariants;
    /** Disabled state - reduces opacity and prevents interaction */
    disabled?: boolean;
    /** Loading state - shows spinner and prevents interaction */
    loading?: boolean;
    /** Full width - button takes full width of container */
    fullWidth?: boolean;
    /** @deprecated Use variant="elevated" instead */
    elevated?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "filled", disabled, loading, fullWidth, children, ...props }, ref) => {

        // Material 3 shape + standard height
        const base = `
      inline-flex items-center justify-center
      rounded-full                   /* M3 shape = Capsule (rounded-full) */
      h-10                           /* 40dp Material min height */
      ps-6 pe-6 gap-2                /* 24dp padding (RTL-aware) */
      text-sm leading-5 tracking-[0.1px] font-medium  /* M3 Label Large: 14px/20px, 0.1px tracking, 500 weight */
      disabled:opacity-38            /* M3 disabled opacity */
      disabled:pointer-events-none
      transition-all duration-short2 ease-emphasized
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
      forced-colors:border forced-colors:border-[ButtonText]  /* High contrast mode support */
    `;

        const widthClass = fullWidth ? "w-full" : "";
        const loadingClass = loading ? "cursor-wait" : "";

        // Apply surface tint to elevated variant (M3 spec)
        const surfaceTintStyle = variant === "elevated" ? getSurfaceTint(1) : {};

        // Clone icon children with M3-compliant sizing (18px for buttons)
        const renderedChildren = cloneIconChildren(children, 18);

        return (
            <button
                ref={ref}
                disabled={disabled || loading}
                className={cn(
                    base,
                    widthClass,
                    loadingClass,
                    stateLayer,
                    rippleEffect,
                    buttonColorVariants[variant],
                    elevationVariants[variant],
                    className
                )}
                style={surfaceTintStyle}
                {...props}
            >
                {loading && (
                    <span
                        className="material-symbols-rounded animate-spin"
                        aria-hidden={true}
                        style={{ fontSize: "18px" }}
                    >
                        progress_activity
                    </span>
                )}
                {renderedChildren}
            </button>
        );
    }
);

Button.displayName = "Button";
