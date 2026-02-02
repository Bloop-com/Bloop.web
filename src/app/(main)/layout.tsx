/**
 * Main Layout - Server Rail Layout
 * 
 * CRITICAL: This file MUST contain the main flex wrapper.
 * This layout persists across all servers and contains the CollapsedServerSidebar.
 */

import { CollapsedServerSidebar } from "@/components/collapsed-server-sidebar";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="h-screen flex overflow-hidden bg-background w-full">
            {/* Server Sidebar - Always visible, static on far left */}
            <CollapsedServerSidebar />

            {/* Rest of the app (Channel Sidebar + Content) - MUST be flex-1 */}
            {children}
        </div>
    );
}
