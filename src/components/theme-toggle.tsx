/**
 * Theme Toggle Component
 * 
 * Simple theme switcher without UI component dependencies
 * 
 * @example
 * ```tsx
 * import { ThemeToggle } from '@/components/theme-toggle'
 * 
 * // Add to any page
 * <ThemeToggle />
 * ```
 */

"use client";

import * as React from "react";
import { useTheme } from "@/providers";

export function ThemeToggle() {
    const { theme, toggleTheme, contrast, setContrast } = useTheme();
    const [mounted, setMounted] = React.useState(false);
    const [announcement, setAnnouncement] = React.useState("");

    // Prevent hydration mismatch
    React.useEffect(() => {
        setMounted(true);
    }, []);

    // Keyboard shortcut: Ctrl/Cmd + Shift + L
    React.useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (
                event.shiftKey &&
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "l"
            ) {
                event.preventDefault();
                toggleTheme();

                const newTheme = theme === "light" ? "dark" : "light";
                setAnnouncement(`Theme switched to ${newTheme} mode`);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [theme, toggleTheme]);

    if (!mounted) {
        return (
            <div className="flex gap-2">
                <div className="h-10 w-10 rounded-full bg-surface-container-highest animate-pulse" />
            </div>
        );
    }

    return (
        <div className="flex items-center gap-2">
            {/* ARIA live region for screen reader announcements */}
            <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="sr-only"
            >
                {announcement}
            </div>

            {/* Theme Toggle Button */}
            <button
                onClick={() => {
                    toggleTheme();
                    const newTheme = theme === "light" ? "dark" : "light";
                    setAnnouncement(`Theme switched to ${newTheme} mode`);
                }}
                className="
                    inline-flex items-center justify-center
                    h-10 w-10 rounded-full
                    bg-secondary-container text-on-secondary-container
                    hover:bg-secondary-container/80
                    active:bg-secondary-container/60
                    transition-colors duration-200
                    focus-visible:outline-none focus-visible:ring-2 
                    focus-visible:ring-primary focus-visible:ring-offset-2
                "
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme (Ctrl+Shift+L)`}
                title={`Current: ${theme} theme. Shortcut: Ctrl+Shift+L`}
            >
                <span className="material-symbols-rounded" aria-hidden="true">
                    {theme === "light" ? "dark_mode" : "light_mode"}
                </span>
            </button>

            {/* Contrast Selector */}
            <div className="flex border border-outline rounded-full overflow-hidden">
                {(["normal", "medium", "high"] as const).map((level) => (
                    <button
                        key={level}
                        onClick={() => {
                            setContrast(level);
                            setAnnouncement(`Contrast set to ${level}`);
                        }}
                        className={`
                            px-3 py-2 text-label-medium transition-colors
                            ${contrast === level
                                ? "bg-secondary-container text-on-secondary-container"
                                : "text-on-surface-variant hover:bg-surface-variant"
                            }
                        `}
                        aria-label={`${level} contrast`}
                        aria-pressed={contrast === level}
                    >
                        {level.charAt(0).toUpperCase()}
                    </button>
                ))}
            </div>
        </div>
    );
}
