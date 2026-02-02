/**
 * UnreadDivider - Visual separator between read and unread messages
 * 
 * Single Responsibility: Displays "Yeni" divider line
 * Open/Closed: Styling can be customized via className prop
 */

"use client";

import * as React from "react";

interface UnreadDividerProps {
    /** Whether to show the divider */
    visible: boolean;
    /** Optional custom className */
    className?: string;
}

export function UnreadDivider({ visible, className }: UnreadDividerProps) {
    if (!visible) return null;

    return (
        <div className={`flex items-center gap-3 px-4 my-4 ${className || ""}`}>
            <div className="flex-1 h-0.5 bg-error" />
            <span className="text-sm font-bold text-error uppercase tracking-wide">
                Yeni
            </span>
            <div className="flex-1 h-0.5 bg-error" />
        </div>
    );
}
