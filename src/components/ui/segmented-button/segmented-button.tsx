"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { stateLayer } from "../button/state-layer";

/**
 * Segmented Button - Material Design 3
 * 
 * Group of related toggle buttons for selecting one or multiple options.
 * 
 * @example
 * ```tsx
 * // Single select
 * <SegmentedButton value={view} onValueChange={setView}>
 *   <SegmentedButton.Item value="list" aria-label="List view">
 *     <Icon name="view_list" />
 *   </SegmentedButton.Item>
 *   <SegmentedButton.Item value="grid" aria-label="Grid view">
 *     <Icon name="grid_view" />
 *   </SegmentedButton.Item>
 * </SegmentedButton>
 * 
 * // Multi select
 * <SegmentedButton type="multiple" value={filters} onValueChange={setFilters}>
 *   <SegmentedButton.Item value="new">New</SegmentedButton.Item>
 *   <SegmentedButton.Item value="sale">Sale</SegmentedButton.Item>
 * </SegmentedButton>
 * ```
 * 
 * @see https://m3.material.io/components/segmented-buttons
 */

interface SegmentedButtonContextValue {
    value: string | string[];
    type: "single" | "multiple";
    onValueChange: (value: string | string[]) => void;
    density: "normal" | "compact";
}

const SegmentedButtonContext = React.createContext<SegmentedButtonContextValue | null>(null);

interface SegmentedButtonProps {
    /** Current selected value(s) */
    value: string | string[];
    /** Selection type - 'single' or 'multiple' */
    type?: "single" | "multiple";
    /** Callback when selection changes */
    onValueChange: (value: string | string[]) => void;
    /** Density - compact for tighter spacing */
    density?: "normal" | "compact";
    /** Button items */
    children: React.ReactNode;
    /** Additional className */
    className?: string;
}

function SegmentedButtonRoot({ value, type = "single", density = "normal", onValueChange, children, className }: SegmentedButtonProps) {
    const heightClass = density === "compact" ? "h-8" : "h-10";

    return (
        <SegmentedButtonContext.Provider value={{ value, type, onValueChange, density }}>
            <div
                role="group"
                className={cn(
                    "inline-flex bg-transparent",
                    heightClass,
                    className
                )}
            >
                {children}
            </div>
        </SegmentedButtonContext.Provider>
    );
}

interface SegmentedButtonItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /** Value for this segment */
    value: string;
    /** Content - Icon and/or Text */
    children: React.ReactNode;
}

function SegmentedButtonItem({ value, children, className, ...props }: SegmentedButtonItemProps) {
    const context = React.useContext(SegmentedButtonContext);

    if (!context) {
        throw new Error('SegmentedButton.Item must be used within SegmentedButton');
    }

    const { value: selectedValue, type, onValueChange, density } = context;

    const isSelected = type === "single"
        ? selectedValue === value
        : Array.isArray(selectedValue) && selectedValue.includes(value);

    const handleClick = () => {
        if (type === "single") {
            onValueChange(value);
        } else {
            const currentValues = selectedValue as string[];
            if (currentValues.includes(value)) {
                onValueChange(currentValues.filter(v => v !== value));
            } else {
                onValueChange([...currentValues, value]);
            }
        }
    };

    // Dynamic padding based on content
    const childrenArray = React.Children.toArray(children);
    const hasIcon = childrenArray.some(
        child => React.isValidElement(child) && child.type && typeof child.type !== 'string'
    );
    const hasText = childrenArray.some(
        child => typeof child === 'string' || (React.isValidElement(child) && typeof child.type === 'string')
    );

    // Adjust padding based on density and content
    const padding = density === "compact"
        ? (hasIcon && hasText ? "px-3" : "px-2")
        : (hasIcon && hasText ? "px-4" : "px-3");

    const heightClass = density === "compact" ? "h-8" : "h-10";
    const textSizeClass = density === "compact" ? "text-label-small" : "text-label-large";

    const base = `
        relative inline-flex items-center justify-center
        ${padding} gap-2 ${heightClass}
        border border-outline
        bg-transparent
        font-medium ${textSizeClass}
        transition-all duration-short2 ease-emphasized
        focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset focus-visible:z-10
        disabled:opacity-38 disabled:pointer-events-none
        -ms-1 first:ms-0 first:rounded-s-full last:rounded-e-full
        forced-colors:border forced-colors:border-[ButtonText]
    `;

    const selectedStyles = isSelected
        ? "bg-secondary-container text-on-secondary-container border-transparent"
        : "text-on-surface hover:bg-surface-variant/8";

    return (
        <button
            type="button"
            role={type === "multiple" ? "checkbox" : "radio"}
            aria-checked={isSelected}
            className={cn(
                base,
                selectedStyles,
                stateLayer,
                className
            )}
            onClick={handleClick}
            {...props}
        >
            {React.Children.map(children, (child) => {
                if (React.isValidElement(child) && child.type && typeof child.type !== 'string') {
                    // Clone Icon element with aria-hidden
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    return React.cloneElement(child as any, {
                        size: 18,
                        "aria-hidden": "true"
                    });
                }
                return child;
            })}
        </button>
    );
}

export const SegmentedButton = Object.assign(SegmentedButtonRoot, {
    Item: SegmentedButtonItem,
});
