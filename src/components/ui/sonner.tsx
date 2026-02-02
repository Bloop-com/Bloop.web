"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, toast } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

/**
 * Material Design 3 Toaster Component
 * 
 * Uses surface-container colors for theme-aware appearance.
 * Light background in light mode, dark background in dark mode.
 */
const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      position="top-right"
      gap={12}
      visibleToasts={3}
      expand={false}
      style={{
        // M3 surface-container - theme-aware colors
        "--normal-bg": "var(--md-sys-color-surface-container-high)",
        "--normal-text": "var(--md-sys-color-on-surface)",
        "--normal-border": "var(--md-sys-color-outline-variant)",
        // Success
        "--success-bg": "var(--md-sys-color-surface-container-high)",
        "--success-text": "var(--md-sys-color-on-surface)",
        "--success-border": "var(--md-sys-color-primary)",
        // Error
        "--error-bg": "var(--md-sys-color-error-container)",
        "--error-text": "var(--md-sys-color-on-error-container)",
        "--error-border": "var(--md-sys-color-error)",
      } as React.CSSProperties}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: `
            flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg min-w-[280px] max-w-[360px]
            bg-[var(--normal-bg)] text-[var(--normal-text)]
            border border-[var(--normal-border)]
            font-medium text-sm
            animate-in slide-in-from-top-2 fade-in duration-200
          `,
          title: "font-medium text-sm leading-tight",
          description: "text-sm opacity-80 mt-0.5",
          icon: "[&>span]:!text-[20px] flex-shrink-0 text-[var(--md-sys-color-primary)]",
          success: `
            !border-l-[3px] !border-l-[var(--success-border)] !rounded-l-lg
          `,
          error: `
            !bg-[var(--error-bg)] !text-[var(--error-text)]
            !border-l-[3px] !border-l-[var(--error-border)] !rounded-l-lg
          `,
        },
      }}
      {...props}
    />
  )
}

export { Toaster, toast }
