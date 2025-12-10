"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { buttonColorVariants, elevationVariants } from "./variants";
import { stateLayer } from "./state-layer";
import { rippleEffect } from "./ripple";

/**
 * Button Component - Material Design 3
 * 
 * Standard button component with multiple visual variants following M3 design system.
 * 
 * @example
 * ```tsx
 * <Button variant="filled">Save Changes</Button>
 * <Button variant="outlined"><Icon name="add" /> Create New</Button>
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
    /** @deprecated Use variant="elevated" instead */
    elevated?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "filled", disabled, ...props }, ref) => {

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

        return (
            <button
                ref={ref}
                disabled={disabled}
                className={cn(
                    base,
                    stateLayer,
                    rippleEffect,
                    buttonColorVariants[variant],
                    elevationVariants[variant],
                    className
                )}
                {...props}
            />
        );
    }
);

Button.displayName = "Button";
