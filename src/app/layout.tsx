import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider, ChannelProvider } from "@/providers";
import { ChatQueryProvider } from "@/modules/chat";
import { RealTimeProvider } from "@/shared/infrastructure/realtime";
import { VideoPlayerProvider } from "@/modules/chat/ui/components/VideoPlayerProvider";
import { Toaster } from "@/components/ui/sonner";
import { DataPurger } from "@/components/dev/DataPurger";
import "./globals.css";

/**
 * Plus Jakarta Sans - Material Design 3 Typography
 * 
 * Optimized font loading with:
 * - Variable font for better performance
 * - Display swap for better UX
 * - Subset optimization
 * - Multiple weights for M3 typography scale
 */
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta-sans",
  weight: ["400", "500", "600", "700"],
  preload: true,
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Bloop - Material Design 3",
  description: "Modern web application built with Material Design 3",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8ff" },
    { media: "(prefers-color-scheme: dark)", color: "#121319" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

/**
 * Root Layout - Clean Provider Shell
 * 
 * Contains ONLY:
 * - HTML/Body with fonts
 * - Global providers (Theme, Query, RealTime, Channel, VideoPlayer)
 * - Toaster for notifications
 * 
 * UI markup is delegated to nested layouts:
 * - (main)/layout.tsx → Server Rail
 * - (main)/[serverId]/layout.tsx → Channel Sidebar
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Prevent FOUC (Flash of Unstyled Content) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('bloop-theme');
                  var contrast = localStorage.getItem('bloop-contrast');
                  
                  if (!theme) {
                    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  }
                  
                  document.documentElement.setAttribute('data-theme', theme);
                  if (contrast && contrast !== 'normal') {
                    document.documentElement.setAttribute('data-contrast', contrast);
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={plusJakartaSans.variable}>
        {/* ☢️ PHASE 8: Data Purger - Remove after zombie data is fixed */}
        <DataPurger />
        <ThemeProvider>
          <ChatQueryProvider>
            <RealTimeProvider autoConnect>
              <ChannelProvider>
                <VideoPlayerProvider>
                  {children}
                </VideoPlayerProvider>
              </ChannelProvider>
            </RealTimeProvider>
          </ChatQueryProvider>
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
