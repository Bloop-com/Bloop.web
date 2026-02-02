"use client";

import * as React from "react";

const STORAGE_KEY = "recent-emojis";
const MAX_RECENT = 3;
const DEFAULT_EMOJIS = ["👍", "❤️", "😂"];

export function useRecentEmojis() {
    const [recentEmojis, setRecentEmojis] = React.useState<string[]>(DEFAULT_EMOJIS);

    // Load from localStorage on mount
    React.useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    setRecentEmojis(parsed.slice(0, MAX_RECENT));
                }
            }
        } catch (e) {
            console.error("Failed to load recent emojis:", e);
        }
    }, []);

    // Add emoji to recent list
    const addRecentEmoji = React.useCallback((emoji: string) => {
        setRecentEmojis((prev) => {
            // Remove if already exists, add to front
            const filtered = prev.filter((e) => e !== emoji);
            const updated = [emoji, ...filtered].slice(0, MAX_RECENT);

            // Save to localStorage
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            } catch (e) {
                console.error("Failed to save recent emojis:", e);
            }

            return updated;
        });
    }, []);

    return { recentEmojis, addRecentEmoji };
}
