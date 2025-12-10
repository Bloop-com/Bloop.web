/**
 * FAB Container - Position Utilities
 * 
 * Helper component for positioning Floating Action Buttons.
 * Provides fixed positioning with Material Design 3 spacing.
 * 
 * @example
 * ```tsx
 * <FABContainer position="bottom-right">
 *   <FAB aria-label="Add">
 *     <Icon name="add" />
 *   </FAB>
 * </FABContainer>
 * ```
 */

"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface FABContainerProps {
    /** Position of the FAB - follows M3 placement guidelines */
    position?: "bottom-right" | "bottom-left" | "top-right" | "top-left" | "bottom-center";
    /** Children (typically a FAB component) */
    children: React.ReactNode;
    /** Additional className */
    className?: string;
    /** Z-index for stacking (default: 40, above most content) */
    zIndex?: number;
}

const positionClasses = {
    "bottom-right": "bottom-4 right-4 md:bottom-6 md:right-6",
    "bottom-left": "bottom-4 left-4 md:bottom-6 md:left-6",
    "top-right": "top-4 right-4 md:top-6 md:right-6",
    "top-left": "top-4 left-4 md:top-6 md:left-6",
    "bottom-center": "bottom-4 left-1/2 -translate-x-1/2 md:bottom-6",
} as const;

export function FABContainer({
    position = "bottom-right",
    children,
    className,
    zIndex = 40,
}: FABContainerProps) {
    return (
        <div
            className={cn(
                "fixed",
                positionClasses[position],
                className
            )}
            style={{ zIndex }}
        >
            {children}
        </div>
    );
}
