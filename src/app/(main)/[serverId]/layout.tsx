/**
 * Server Layout - Channel Sidebar Layout
 * 
 * CRITICAL: This layout handles the context of a specific server.
 * Contains SidebarProvider, AppSidebar, and SidebarInset with proper flex layout.
 */

import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ChannelTitle } from "@/components/channel-title";

interface ServerLayoutProps {
    children: React.ReactNode;
    params: Promise<{ serverId: string }>;
}

export default async function ServerLayout({
    children,
    params,
}: ServerLayoutProps) {
    const { serverId } = await params;

    return (
        <SidebarProvider defaultOpen={true} className="flex-1 flex overflow-hidden py-3 pr-3 gap-2">
            <AppSidebar serverId={serverId} />
            <SidebarInset className="flex-1 flex flex-col h-full w-full overflow-hidden rounded-xl shadow-lg bg-surface-container">
                <div className="flex items-center gap-3 px-4 py-3 shrink-0">
                    <SidebarTrigger />
                    <ChannelTitle />
                </div>
                <div className="flex-1 overflow-hidden bg-surface-container-lowest rounded-b-xl">
                    {children}
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}
