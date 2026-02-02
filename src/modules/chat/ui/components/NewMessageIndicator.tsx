/**
 * NewMessageIndicator - Floating button showing unread message count
 * 
 * Single Responsibility: Displays unread count and triggers scroll action
 * Open/Closed: Can be extended with animations without modifying
 */

"use client";

import * as React from "react";

interface NewMessageIndicatorProps {
    /** Number of unread messages */
    count: number;
    /** Callback when user clicks to scroll to bottom */
    onScrollToBottom: () => void;
}

export function NewMessageIndicator({ count, onScrollToBottom }: NewMessageIndicatorProps) {
    if (count === 0) return null;

    return (
        <button
            onClick={onScrollToBottom}
            className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20
                px-4 py-2 rounded-full
                bg-primary text-on-primary
                shadow-e3 hover:shadow-e4
                flex items-center gap-2
                animate-in slide-in-from-bottom-2 fade-in duration-300"
        >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
            </svg>
            <span className="text-sm font-medium">
                {count} yeni mesaj
            </span>
        </button>
    );
}
