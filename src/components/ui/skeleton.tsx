/**
 * Loading Skeleton Component
 * 
 * Provides placeholder loading states while content loads.
 * Follows Material Design 3 motion and color guidelines.
 * 
 * @example
 * ```tsx
 * // Button skeleton
 * <Skeleton variant="button" />
 * 
 * // Custom size
 * <Skeleton className="w-full h-32" />
 * ```
 */

"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Predefined variant for common components */
    variant?: "button" | "icon" | "text" | "avatar" | "card";
    /** Whether to animate (disable if user prefers reduced motion) */
    animate?: boolean;
}

const variantStyles = {
    button: "h-10 w-24 rounded-full",
    icon: "h-10 w-10 rounded-full",
    text: "h-4 w-full rounded-xs",
    avatar: "h-12 w-12 rounded-full",
    card: "h-32 w-full rounded-l",
};

export function Skeleton({
    className,
    variant,
    animate = true,
    ...props
}: SkeletonProps) {
    const baseStyles = `
    bg-surface-container-highest
    ${animate ? "animate-pulse" : ""}
  `;

    const variantStyle = variant ? variantStyles[variant] : "";

    return (
        <div
            className={cn(baseStyles, variantStyle, className)}
            role="status"
            aria-label="Loading..."
            aria-live="polite"
            {...props}
        >
            <span className="sr-only">Loading...</span>
        </div>
    );
}

/**
 * Skeleton Group - Multiple skeletons in a pattern
 */
interface SkeletonGroupProps {
    /** Number of skeleton items */
    count?: number;
    /** Variant for each skeleton */
    variant?: SkeletonProps["variant"];
    /** Custom className for each skeleton */
    className?: string;
    /** Gap between skeletons */
    gap?: number;
}

export function SkeletonGroup({
    count = 3,
    variant = "text",
    className,
    gap = 4,
}: SkeletonGroupProps) {
    return (
        <div className={`flex flex-col gap-${gap}`}>
            {Array.from({ length: count }).map((_, i) => (
                <Skeleton key={i} variant={variant} className={className} />
            ))}
        </div>
    );
}
