"use client";

import * as React from "react";
import { ServerSidebar, mockServers } from "@/components/discord";

/**
 * CollapsedServerSidebar - Static server sidebar on the far left
 * 
 * Always visible, provides Discord-style server navigation.
 * This component is OUTSIDE of SidebarProvider intentionally.
 */
export function CollapsedServerSidebar() {
    const [activeServerId, setActiveServerId] = React.useState("1");

    return (
        <div className="shrink-0 h-full">
            <ServerSidebar
                servers={mockServers}
                activeServerId={activeServerId}
                onServerChange={setActiveServerId}
            />
        </div>
    );
}
