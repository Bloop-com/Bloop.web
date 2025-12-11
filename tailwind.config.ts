import type { Config } from "tailwindcss";

export default {
    darkMode: ["class", '[data-theme="dark"]'],

    content: ["./src/**/*.{ts,tsx,js,jsx}"],

    theme: {
        extend: {
            colors: {
                // === PRIMARY ROLE ===
                primary: "rgb(from var(--md-sys-color-primary) r g b / <alpha-value>)",
                "on-primary": "rgb(from var(--md-sys-color-on-primary) r g b / <alpha-value>)",
                "primary-container": "rgb(from var(--md-sys-color-primary-container) r g b / <alpha-value>)",
                "on-primary-container": "rgb(from var(--md-sys-color-on-primary-container) r g b / <alpha-value>)",

                // === SECONDARY ROLE ===
                secondary: "rgb(from var(--md-sys-color-secondary) r g b / <alpha-value>)",
                "on-secondary": "rgb(from var(--md-sys-color-on-secondary) r g b / <alpha-value>)",
                "secondary-container": "rgb(from var(--md-sys-color-secondary-container) r g b / <alpha-value>)",
                "on-secondary-container": "rgb(from var(--md-sys-color-on-secondary-container) r g b / <alpha-value>)",

                // === TERTIARY ROLE ===
                tertiary: "rgb(from var(--md-sys-color-tertiary) r g b / <alpha-value>)",
                "on-tertiary": "rgb(from var(--md-sys-color-on-tertiary) r g b / <alpha-value>)",
                "tertiary-container": "rgb(from var(--md-sys-color-tertiary-container) r g b / <alpha-value>)",
                "on-tertiary-container": "rgb(from var(--md-sys-color-on-tertiary-container) r g b / <alpha-value>)",

                // === ERROR ROLE ===
                error: "rgb(from var(--md-sys-color-error) r g b / <alpha-value>)",
                "on-error": "rgb(from var(--md-sys-color-on-error) r g b / <alpha-value>)",
                "error-container": "rgb(from var(--md-sys-color-error-container) r g b / <alpha-value>)",
                "on-error-container": "rgb(from var(--md-sys-color-on-error-container) r g b / <alpha-value>)",

                // === SURFACE ROLE ===
                surface: "rgb(from var(--md-sys-color-surface) r g b / <alpha-value>)",
                "on-surface": "rgb(from var(--md-sys-color-on-surface) r g b / <alpha-value>)",

                "surface-variant": "rgb(from var(--md-sys-color-surface-variant) r g b / <alpha-value>)",
                "on-surface-variant": "rgb(from var(--md-sys-color-on-surface-variant) r g b / <alpha-value>)",

                // === OUTLINE ROLE ===
                outline: "rgb(from var(--md-sys-color-outline) r g b / <alpha-value>)",
                "outline-variant": "rgb(from var(--md-sys-color-outline-variant) r g b / <alpha-value>)",

                // === INVERSE ===
                "inverse-surface": "rgb(from var(--md-sys-color-inverse-surface) r g b / <alpha-value>)",
                "inverse-on-surface": "rgb(from var(--md-sys-color-inverse-on-surface) r g b / <alpha-value>)",
                "inverse-primary": "rgb(from var(--md-sys-color-inverse-primary) r g b / <alpha-value>)",

                // === SURFACE CONTAINERS ===
                "surface-container-lowest": "rgb(from var(--md-sys-color-surface-container-lowest) r g b / <alpha-value>)",
                "surface-container-low": "rgb(from var(--md-sys-color-surface-container-low) r g b / <alpha-value>)",
                "surface-container": "rgb(from var(--md-sys-color-surface-container) r g b / <alpha-value>)",
                "surface-container-high": "rgb(from var(--md-sys-color-surface-container-high) r g b / <alpha-value>)",
                "surface-container-highest": "rgb(from var(--md-sys-color-surface-container-highest) r g b / <alpha-value>)",

                // === SHADCN/UI COMPATIBILITY (uses bridge variables from tokens.css) ===
                // Note: 'background' uses the bridge variable which points to M3 --md-sys-color-background
                background: "rgb(from var(--background) r g b / <alpha-value>)",
                "on-background": "rgb(from var(--md-sys-color-on-background) r g b / <alpha-value>)",
                foreground: "rgb(from var(--foreground) r g b / <alpha-value>)",
                card: {
                    DEFAULT: "rgb(from var(--card) r g b / <alpha-value>)",
                    foreground: "rgb(from var(--card-foreground) r g b / <alpha-value>)",
                },
                popover: {
                    DEFAULT: "rgb(from var(--popover) r g b / <alpha-value>)",
                    foreground: "rgb(from var(--popover-foreground) r g b / <alpha-value>)",
                },
                muted: {
                    DEFAULT: "rgb(from var(--muted) r g b / <alpha-value>)",
                    foreground: "rgb(from var(--muted-foreground) r g b / <alpha-value>)",
                },
                accent: {
                    DEFAULT: "rgb(from var(--accent) r g b / <alpha-value>)",
                    foreground: "rgb(from var(--accent-foreground) r g b / <alpha-value>)",
                },
                destructive: {
                    DEFAULT: "rgb(from var(--destructive) r g b / <alpha-value>)",
                    foreground: "rgb(from var(--destructive-foreground) r g b / <alpha-value>)",
                },
                border: "rgb(from var(--border) r g b / <alpha-value>)",
                input: "rgb(from var(--input) r g b / <alpha-value>)",
                ring: "rgb(from var(--ring) r g b / <alpha-value>)",
                sidebar: {
                    DEFAULT: "rgb(from var(--sidebar) r g b / <alpha-value>)",
                    foreground: "rgb(from var(--sidebar-foreground) r g b / <alpha-value>)",
                    primary: "rgb(from var(--sidebar-primary) r g b / <alpha-value>)",
                    "primary-foreground": "rgb(from var(--sidebar-primary-foreground) r g b / <alpha-value>)",
                    accent: "rgb(from var(--sidebar-accent) r g b / <alpha-value>)",
                    "accent-foreground": "rgb(from var(--sidebar-accent-foreground) r g b / <alpha-value>)",
                    border: "rgb(from var(--sidebar-border) r g b / <alpha-value>)",
                    ring: "rgb(from var(--sidebar-ring) r g b / <alpha-value>)",
                },
                chart: {
                    1: "rgb(from var(--chart-1) r g b / <alpha-value>)",
                    2: "rgb(from var(--chart-2) r g b / <alpha-value>)",
                    3: "rgb(from var(--chart-3) r g b / <alpha-value>)",
                    4: "rgb(from var(--chart-4) r g b / <alpha-value>)",
                    5: "rgb(from var(--chart-5) r g b / <alpha-value>)",
                },
            },

            borderRadius: {
                none: "var(--md-sys-shape-corner-none)",
                xs: "var(--md-sys-shape-corner-extra-small)",
                s: "var(--md-sys-shape-corner-small)",
                m: "var(--md-sys-shape-corner-medium)",
                l: "var(--md-sys-shape-corner-large)",
                xl: "var(--md-sys-shape-corner-extra-large)",
                full: "var(--md-sys-shape-corner-full)",
                // shadcn compatibility
                sm: "calc(var(--radius) - 4px)",
                md: "var(--radius)",
                lg: "calc(var(--radius) + 4px)",
            },

            boxShadow: {
                e0: "var(--md-sys-elevation-level0)",
                e1: "var(--md-sys-elevation-level1)",
                e2: "var(--md-sys-elevation-level2)",
                e3: "var(--md-sys-elevation-level3)",
                e4: "var(--md-sys-elevation-level4)",
                e5: "var(--md-sys-elevation-level5)",
            },

            transitionDuration: {
                "short1": "var(--md-sys-motion-duration-short1)",
                "short2": "var(--md-sys-motion-duration-short2)",
                "short3": "var(--md-sys-motion-duration-short3)",
                "short4": "var(--md-sys-motion-duration-short4)",
                "medium1": "var(--md-sys-motion-duration-medium1)",
                "medium2": "var(--md-sys-motion-duration-medium2)",
                "medium3": "var(--md-sys-motion-duration-medium3)",
                "medium4": "var(--md-sys-motion-duration-medium4)",
                "long1": "var(--md-sys-motion-duration-long1)",
                "long2": "var(--md-sys-motion-duration-long2)",
                "long3": "var(--md-sys-motion-duration-long3)",
                "long4": "var(--md-sys-motion-duration-long4)",
            },

            transitionTimingFunction: {
                linear: "var(--md-sys-motion-easing-linear)",
                standard: "var(--md-sys-motion-easing-standard)",
                "standard-accelerate": "var(--md-sys-motion-easing-standard-accelerate)",
                "standard-decelerate": "var(--md-sys-motion-easing-standard-decelerate)",
                emphasized: "var(--md-sys-motion-easing-emphasized)",
                "emphasized-accelerate": "var(--md-sys-motion-easing-emphasized-accelerate)",
                "emphasized-decelerate": "var(--md-sys-motion-easing-emphasized-decelerate)",
            },

            fontFamily: {
                "display-large": "var(--md-sys-typescale-display-large-font)",
                "display-medium": "var(--md-sys-typescale-display-medium-font)",
                "display-small": "var(--md-sys-typescale-display-small-font)",
                "headline-large": "var(--md-sys-typescale-headline-large-font)",
                "headline-medium": "var(--md-sys-typescale-headline-medium-font)",
                "headline-small": "var(--md-sys-typescale-headline-small-font)",
                "title-large": "var(--md-sys-typescale-title-large-font)",
                "title-medium": "var(--md-sys-typescale-title-medium-font)",
                "title-small": "var(--md-sys-typescale-title-small-font)",
                "label-large": "var(--md-sys-typescale-label-large-font)",
                "label-medium": "var(--md-sys-typescale-label-medium-font)",
                "label-small": "var(--md-sys-typescale-label-small-font)",
                "body-large": "var(--md-sys-typescale-body-large-font)",
                "body-medium": "var(--md-sys-typescale-body-medium-font)",
                "body-small": "var(--md-sys-typescale-body-small-font)",
            },

            fontSize: {
                "display-large": ["var(--md-sys-typescale-display-large-size)", {
                    lineHeight: "var(--md-sys-typescale-display-large-line-height)",
                    letterSpacing: "var(--md-sys-typescale-display-large-tracking)",
                    fontWeight: "var(--md-sys-typescale-display-large-weight)"
                }],
                "display-medium": ["var(--md-sys-typescale-display-medium-size)", {
                    lineHeight: "var(--md-sys-typescale-display-medium-line-height)",
                    letterSpacing: "var(--md-sys-typescale-display-medium-tracking)",
                    fontWeight: "var(--md-sys-typescale-display-medium-weight)"
                }],
                "display-small": ["var(--md-sys-typescale-display-small-size)", {
                    lineHeight: "var(--md-sys-typescale-display-small-line-height)",
                    letterSpacing: "var(--md-sys-typescale-display-small-tracking)",
                    fontWeight: "var(--md-sys-typescale-display-small-weight)"
                }],
                "headline-large": ["var(--md-sys-typescale-headline-large-size)", {
                    lineHeight: "var(--md-sys-typescale-headline-large-line-height)",
                    letterSpacing: "var(--md-sys-typescale-headline-large-tracking)",
                    fontWeight: "var(--md-sys-typescale-headline-large-weight)"
                }],
                "headline-medium": ["var(--md-sys-typescale-headline-medium-size)", {
                    lineHeight: "var(--md-sys-typescale-headline-medium-line-height)",
                    letterSpacing: "var(--md-sys-typescale-headline-medium-tracking)",
                    fontWeight: "var(--md-sys-typescale-headline-medium-weight)"
                }],
                "headline-small": ["var(--md-sys-typescale-headline-small-size)", {
                    lineHeight: "var(--md-sys-typescale-headline-small-line-height)",
                    letterSpacing: "var(--md-sys-typescale-headline-small-tracking)",
                    fontWeight: "var(--md-sys-typescale-headline-small-weight)"
                }],
                "title-large": ["var(--md-sys-typescale-title-large-size)", {
                    lineHeight: "var(--md-sys-typescale-title-large-line-height)",
                    letterSpacing: "var(--md-sys-typescale-title-large-tracking)",
                    fontWeight: "var(--md-sys-typescale-title-large-weight)"
                }],
                "title-medium": ["var(--md-sys-typescale-title-medium-size)", {
                    lineHeight: "var(--md-sys-typescale-title-medium-line-height)",
                    letterSpacing: "var(--md-sys-typescale-title-medium-tracking)",
                    fontWeight: "var(--md-sys-typescale-title-medium-weight)"
                }],
                "title-small": ["var(--md-sys-typescale-title-small-size)", {
                    lineHeight: "var(--md-sys-typescale-title-small-line-height)",
                    letterSpacing: "var(--md-sys-typescale-title-small-tracking)",
                    fontWeight: "var(--md-sys-typescale-title-small-weight)"
                }],
                "label-large": ["var(--md-sys-typescale-label-large-size)", {
                    lineHeight: "var(--md-sys-typescale-label-large-line-height)",
                    letterSpacing: "var(--md-sys-typescale-label-large-tracking)",
                    fontWeight: "var(--md-sys-typescale-label-large-weight)"
                }],
                "label-medium": ["var(--md-sys-typescale-label-medium-size)", {
                    lineHeight: "var(--md-sys-typescale-label-medium-line-height)",
                    letterSpacing: "var(--md-sys-typescale-label-medium-tracking)",
                    fontWeight: "var(--md-sys-typescale-label-medium-weight)"
                }],
                "label-small": ["var(--md-sys-typescale-label-small-size)", {
                    lineHeight: "var(--md-sys-typescale-label-small-line-height)",
                    letterSpacing: "var(--md-sys-typescale-label-small-tracking)",
                    fontWeight: "var(--md-sys-typescale-label-small-weight)"
                }],
                "body-large": ["var(--md-sys-typescale-body-large-size)", {
                    lineHeight: "var(--md-sys-typescale-body-large-line-height)",
                    letterSpacing: "var(--md-sys-typescale-body-large-tracking)",
                    fontWeight: "var(--md-sys-typescale-body-large-weight)"
                }],
                "body-medium": ["var(--md-sys-typescale-body-medium-size)", {
                    lineHeight: "var(--md-sys-typescale-body-medium-line-height)",
                    letterSpacing: "var(--md-sys-typescale-body-medium-tracking)",
                    fontWeight: "var(--md-sys-typescale-body-medium-weight)"
                }],
                "body-small": ["var(--md-sys-typescale-body-small-size)", {
                    lineHeight: "var(--md-sys-typescale-body-small-line-height)",
                    letterSpacing: "var(--md-sys-typescale-body-small-tracking)",
                    fontWeight: "var(--md-sys-typescale-body-small-weight)"
                }],
            },
        },
    },

    plugins: [],
} satisfies Config;
