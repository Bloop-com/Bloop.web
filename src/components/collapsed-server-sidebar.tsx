"use client";

import * as React from "react";
import { ServerSidebar } from "@/modules/chat/ui";
import { mockServers, mockServerFolders } from "@/modules/chat/infrastructure/mock-data";
import type { SidebarItem } from "@/modules/chat/domain";

/**
 * CollapsedServerSidebar - Static server sidebar on the far left
 * 
 * Features:
 * - Unified list: servers and folders can be freely reordered together
 * - Drag servers to reorder
 * - Drag server onto server to create folder
 * - Drag server into folder
 * - Drag server out of folder
 * - Drag folders to reorder
 * - Drag folder onto folder to merge
 */
export function CollapsedServerSidebar() {
    const [activeServerId, setActiveServerId] = React.useState("1");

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

    return (
        <div className="shrink-0 h-full">
            <ServerSidebar
                items={items}
                activeServerId={activeServerId}
                onServerChange={setActiveServerId}
                onFolderToggle={handleFolderToggle}
                onUpdate={setItems}
            />
        </div>
    );
}
