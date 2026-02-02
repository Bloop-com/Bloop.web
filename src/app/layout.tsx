import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider, ChannelProvider } from "@/providers";
import { ChatQueryProvider } from "@/modules/chat";
import "./globals.css";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { CollapsedServerSidebar } from "@/components/collapsed-server-sidebar"
import { ChannelTitle } from "@/components/channel-title"
import { VideoPlayerProvider } from "@/modules/chat/ui/components/VideoPlayerProvider"
import { Toaster } from "@/components/ui/sonner"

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
  weight: ["400", "500", "600", "700"], // M3 typography weights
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Material Symbols */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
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
        <ThemeProvider>
          <ChatQueryProvider>
            <ChannelProvider>
              <VideoPlayerProvider>
                {/* Chat-style layout: ServerSidebar | ChannelSidebar | MainContent */}
                <div className="h-screen flex overflow-hidden">
                  {/* Server Sidebar - Always visible, static on far left */}
                  <CollapsedServerSidebar />

                  {/* Rest of the app with collapsible sidebar */}
                  <SidebarProvider className="flex-1 overflow-hidden py-3 pr-3 gap-2">
                    <AppSidebar />
                    <SidebarInset className="md:pl-0 h-full overflow-hidden flex flex-col gap-2 rounded-xl shadow-lg bg-surface-container">
                      <div className="flex items-center gap-3 px-4 py-3 shrink-0">
                        <SidebarTrigger />
                        <ChannelTitle />
                      </div>
                      <div className="flex-1 overflow-hidden bg-surface-container-lowest rounded-b-xl">
                        {children}
                      </div>
                    </SidebarInset>
                  </SidebarProvider>
                </div>
              </VideoPlayerProvider>
            </ChannelProvider>
          </ChatQueryProvider>
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
