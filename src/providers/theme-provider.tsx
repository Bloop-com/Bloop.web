/**
 * Theme Provider - Material Design 3
 * 
 * Production-ready theme management with:
 * - SSR-safe initialization
 * - localStorage persistence
 * - Type-safe theme values
 * - System preference detection
 * - Contrast mode support
 * 
 * @example
 * ```tsx
 * // In layout.tsx
 * <ThemeProvider>
 *   {children}
 * </ThemeProvider>
 * 
 * // In any component
 * const { theme, setTheme, contrast, setContrast } = useTheme()
 * ```
 */

"use client";

import * as React from "react";

// ============================================================================
// Types
// ============================================================================

export type Theme = "light" | "dark";
export type Contrast = "normal" | "medium" | "high";

interface ThemeContextValue {
    /** Current theme - synced with localStorage and system preference */
    theme: Theme;
    /** Set theme - updates DOM and localStorage */
    setTheme: (theme: Theme) => void;
    /** Current contrast level */
    contrast: Contrast;
    /** Set contrast level - updates DOM and localStorage */
    setContrast: (contrast: Contrast) => void;
    /** Toggle between light and dark theme */
    toggleTheme: () => void;
    /** System preference (read-only) */
    systemTheme: Theme;
}

// ============================================================================
// Context
// ============================================================================

const ThemeContext = React.createContext<ThemeContextValue | undefined>(
    undefined
);

// ============================================================================
// Storage Keys
// ============================================================================

const STORAGE_KEYS = {
    THEME: "bloop-theme",
    CONTRAST: "bloop-contrast",
} as const;

// ============================================================================
// Utilities
// ============================================================================

/**
 * Get system theme preference
 * SSR-safe: returns 'light' on server
 */
function getSystemTheme(): Theme {
    if (typeof window === "undefined") return "light";

    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
}

/**
 * Get theme from localStorage
 * SSR-safe: returns null on server
 */
function getStoredTheme(): Theme | null {
    if (typeof window === "undefined") return null;

    try {
        const stored = localStorage.getItem(STORAGE_KEYS.THEME);
        if (stored === "light" || stored === "dark") {
            return stored;
        }
    } catch (error) {
        console.warn("Failed to read theme from localStorage:", error);
    }

    return null;
}

/**
 * Get contrast from localStorage
 * SSR-safe: returns 'normal' on server
 */
function getStoredContrast(): Contrast {
    if (typeof window === "undefined") return "normal";

    try {
        const stored = localStorage.getItem(STORAGE_KEYS.CONTRAST);
        if (stored === "normal" || stored === "medium" || stored === "high") {
            return stored;
        }
    } catch (error) {
        console.warn("Failed to read contrast from localStorage:", error);
    }

    return "normal";
}

/**
 * Update DOM with theme and contrast
 */
function updateDOM(theme: Theme, contrast: Contrast) {
    if (typeof document === "undefined") return;

    const root = document.documentElement;

    // Update theme
    root.setAttribute("data-theme", theme);

    // Update contrast (only if not normal)
    if (contrast === "normal") {
        root.removeAttribute("data-contrast");
    } else {
        root.setAttribute("data-contrast", contrast);
    }

    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
        const bgColor = getComputedStyle(root).getPropertyValue(
            "--md-sys-color-background"
        );
        metaThemeColor.setAttribute("content", bgColor.trim());
    }
}

// ============================================================================
// Provider Component
// ============================================================================

interface ThemeProviderProps {
    children: React.ReactNode;
    /** Default theme if no stored preference exists */
    defaultTheme?: Theme;
    /** Default contrast if no stored preference exists */
    defaultContrast?: Contrast;
    /** Force a specific theme (disables localStorage and user control) */
    forcedTheme?: Theme;
    /** Disable localStorage persistence */
    disableStoragePersistence?: boolean;
}

export function ThemeProvider({
    children,
    defaultTheme = "light",
    defaultContrast = "normal",
    forcedTheme,
    disableStoragePersistence = false,
}: ThemeProviderProps) {
    // System theme preference
    const [systemTheme, setSystemTheme] = React.useState<Theme>(() =>
        getSystemTheme()
    );

    // User-selected theme (null = use system preference)
    const [userTheme, setUserTheme] = React.useState<Theme | null>(() => {
        if (forcedTheme) return null;
        return getStoredTheme();
    });

    // Contrast level
    const [contrast, setContrastState] = React.useState<Contrast>(() =>
        getStoredContrast()
    );

    // Computed theme (priority: forced > user > system > default)
    const theme = forcedTheme || userTheme || systemTheme || defaultTheme;

    // ============================================================================
    // Effects
    // ============================================================================

    // Listen to system theme changes
    React.useEffect(() => {
        if (forcedTheme) return;

        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

        const handleChange = (e: MediaQueryListEvent) => {
            setSystemTheme(e.matches ? "dark" : "light");
        };

        // Modern browsers
        if (mediaQuery.addEventListener) {
            mediaQuery.addEventListener("change", handleChange);
            return () => mediaQuery.removeEventListener("change", handleChange);
        }
        // Legacy browsers
        else {
            mediaQuery.addListener(handleChange);
            return () => mediaQuery.removeListener(handleChange);
        }
    }, [forcedTheme]);

    // Multi-tab synchronization via BroadcastChannel API
    React.useEffect(() => {
        if (typeof window === "undefined" || disableStoragePersistence) return;

        try {
            const channel = new BroadcastChannel("bloop-theme-sync");

            channel.onmessage = (event) => {
                if (event.data.theme && event.data.theme !== userTheme) {
                    setUserTheme(event.data.theme);
                }
                if (event.data.contrast && event.data.contrast !== contrast) {
                    setContrastState(event.data.contrast);
                }
            };

            return () => channel.close();
        } catch (error) {
            // BroadcastChannel not supported or failed - gracefully degrade
            console.warn(
                "Multi-tab synchronization unavailable:",
                error instanceof Error ? error.message : "Unknown error"
            );
        }
    }, [userTheme, contrast, disableStoragePersistence]);

    // Update DOM when theme or contrast changes
    React.useEffect(() => {
        updateDOM(theme, contrast);
    }, [theme, contrast]);

    // Persist to localStorage
    React.useEffect(() => {
        if (disableStoragePersistence || forcedTheme) return;

        try {
            if (userTheme) {
                localStorage.setItem(STORAGE_KEYS.THEME, userTheme);
            } else {
                localStorage.removeItem(STORAGE_KEYS.THEME);
            }
        } catch (error) {
            console.warn("Failed to save theme to localStorage:", error);
        }
    }, [userTheme, disableStoragePersistence, forcedTheme]);

    React.useEffect(() => {
        if (disableStoragePersistence) return;

        try {
            localStorage.setItem(STORAGE_KEYS.CONTRAST, contrast);
        } catch (error) {
            console.warn("Failed to save contrast to localStorage:", error);
        }
    }, [contrast, disableStoragePersistence]);

    // ============================================================================
    // Handlers
    // ============================================================================

    const setTheme = React.useCallback(
        (newTheme: Theme) => {
            if (forcedTheme) {
                console.warn("Theme is forced and cannot be changed");
                return;
            }
            setUserTheme(newTheme);

            // Broadcast theme change to other tabs
            if (!disableStoragePersistence) {
                try {
                    const channel = new BroadcastChannel("bloop-theme-sync");
                    channel.postMessage({ theme: newTheme });
                    channel.close();
                } catch (error) {
                    // Silently fail if BroadcastChannel not supported
                }
            }
        },
        [forcedTheme, disableStoragePersistence]
    );

    const setContrast = React.useCallback(
        (newContrast: Contrast) => {
            setContrastState(newContrast);

            // Broadcast contrast change to other tabs
            if (!disableStoragePersistence) {
                try {
                    const channel = new BroadcastChannel("bloop-theme-sync");
                    channel.postMessage({ contrast: newContrast });
                    channel.close();
                } catch (error) {
                    // Silently fail if BroadcastChannel not supported
                }
            }
        },
        [disableStoragePersistence]
    );

    const toggleTheme = React.useCallback(() => {
        setTheme(theme === "light" ? "dark" : "light");
    }, [theme, setTheme]);

    // ============================================================================
    // Context Value
    // ============================================================================

    const value = React.useMemo<ThemeContextValue>(
        () => ({
            theme,
            setTheme,
            contrast,
            setContrast,
            toggleTheme,
            systemTheme,
        }),
        [theme, setTheme, contrast, setContrast, toggleTheme, systemTheme]
    );

    return (
        <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    );
}

// ============================================================================
// Hook
// ============================================================================

/**
 * Access theme context
 * 
 * @throws {Error} If used outside ThemeProvider
 * 
 * @example
 * ```tsx
 * function ThemeToggle() {
 *   const { theme, toggleTheme } = useTheme()
 *   
 *   return (
 *     <button onClick={toggleTheme}>
 *       {theme === 'light' ? '🌙' : '☀️'}
 *     </button>
 *   )
 * }
 * ```
 */
export function useTheme(): ThemeContextValue {
    const context = React.useContext(ThemeContext);

    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }

    return context;
}
