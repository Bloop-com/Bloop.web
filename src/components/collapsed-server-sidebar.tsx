"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import { ServerSidebar } from "@/modules/chat/ui";
import { mockServers, mockServerFolders } from "@/modules/chat/infrastructure/mock-data";
import { getDefaultChannelForServer } from "@/lib/mock";
import type { SidebarItem } from "@/modules/chat/domain";

/**
 * CollapsedServerSidebar - Static server sidebar on the far left
 * 
 * REFACTORED: Now uses URL-based state via useParams()
 * 
 * Features:
 * - Unified list: servers and folders can be freely reordered together
 * - Drag servers to reorder
 * - Drag server onto server to create folder
 * - Drag server into folder
 * - Drag server out of folder
 * - Drag folders to reorder
 * - Drag folder onto folder to merge
 * - URL-based active state via useParams()
 * - Navigation via router.push()
 */
export function CollapsedServerSidebar() {
    const params = useParams();
    const router = useRouter();

    // Active server comes from URL, not local state
    const activeServerId = (params?.serverId as string) || "";

    // Initialize unified items from mock data
    const [items, setItems] = React.useState<SidebarItem[]>(() => {
        const serverItems: SidebarItem[] = mockServers.map(s => ({
            type: "server" as const,
            id: s.id,
            data: s,
        }));
        const folderItems: SidebarItem[] = mockServerFolders.map(f => ({
            type: "folder" as const,
            id: f.id,
            data: f,
        }));
        // Interleave: servers first, then folders
        return [...serverItems, ...folderItems];
    });

    // Toggle folder expanded state
    const handleFolderToggle = (folderId: string) => {
        setItems(prev => prev.map(item =>
            item.type === "folder" && item.id === folderId
                ? { ...item, data: { ...item.data, isExpanded: !item.data.isExpanded } }
                : item
        ));
    };

    // Navigate to server's default channel when server is clicked
    const handleServerChange = React.useCallback((serverId: string) => {
        // Handle home specially
        if (serverId === "home") {
            router.push("/");
            return;
        }

        // Find the default channel for this server
        const defaultChannel = getDefaultChannelForServer(serverId);

        if (defaultChannel) {
            router.push(`/${serverId}/${defaultChannel.id}`);
        } else {
            router.push(`/${serverId}`);
        }
    }, [router]);

    return (
        <div className="shrink-0 h-full">
            <ServerSidebar
                items={items}
                activeServerId={activeServerId}
                onServerChange={handleServerChange}
                onFolderToggle={handleFolderToggle}
                onUpdate={setItems}
            />
        </div>
    );
}
