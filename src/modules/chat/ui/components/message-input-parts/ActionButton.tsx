/**
 * ActionButton - M3 styled action button with forwardRef
 * 
 * Used in message input for popover triggers
 */

"use client";

import * as React from "react";
import { M3_MOTION } from "../../shared/constants";

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    title: string;
}

export const ActionButton = React.forwardRef<HTMLButtonElement, ActionButtonProps>(
    ({ children, title, onClick, ...props }, ref) => {
        return (
            <button
                ref={ref}
                onClick={onClick}
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                    color: "var(--md-sys-color-on-surface-variant)",
                    transition: `background-color ${M3_MOTION.short3} ${M3_MOTION.standard}, color ${M3_MOTION.short3} ${M3_MOTION.standard}, transform ${M3_MOTION.short2} ${M3_MOTION.emphasizedAccel}`,
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "var(--md-sys-color-surface-container-high)";
                    e.currentTarget.style.color = "var(--md-sys-color-on-surface)";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = "var(--md-sys-color-on-surface-variant)";
                }}
                title={title}
                {...props}
            >
                {children}
            </button>
        );
    }
);

ActionButton.displayName = "ActionButton";
