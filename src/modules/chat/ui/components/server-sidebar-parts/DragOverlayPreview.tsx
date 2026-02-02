/**
 * DragOverlayPreview - Drag overlay preview renderer
 */

"use client";

import * as React from "react";
import { parseId } from "./utils";
import type { SidebarItem, Server, ServerFolder } from "./types";

interface DragOverlayPreviewProps {
    activeId: string | null;
    items: SidebarItem[];
}

export function DragOverlayPreview({ activeId, items }: DragOverlayPreviewProps) {
    if (!activeId) return null;
    const parsed = parseId(activeId);

    if (parsed.type === "server" && parsed.serverId) {
        const item = items.find(i => i.type === "server" && i.id === parsed.serverId);
        if (!item) return null;
        const server = (item as { data: Server }).data;
        return (
            <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center text-xl font-semibold shadow-e3">
                {server.icon}
            </div>
        );
    }

    if (parsed.type === "folder-server" && parsed.serverId && parsed.folderId) {
        const folderItem = items.find(i => i.type === "folder" && i.id === parsed.folderId);
        if (!folderItem) return null;
        const server = (folderItem as { data: ServerFolder }).data.servers.find(s => s.id === parsed.serverId);
        if (!server) return null;
        return (
            <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center text-xl font-semibold shadow-e3">
                {server.icon}
            </div>
        );
    }

    if (parsed.type === "folder" && parsed.folderId) {
        const item = items.find(i => i.type === "folder" && i.id === parsed.folderId);
        if (!item) return null;
        const folder = (item as { data: ServerFolder }).data;
        return (
            <div className="w-12 h-12 rounded-2xl bg-surface-container-highest flex flex-wrap items-center justify-center gap-0.5 p-1 shadow-e3">
                {folder.servers.slice(0, 4).map(s => (
                    <div key={s.id} className="w-5 h-5 rounded-md bg-surface-container flex items-center justify-center text-[10px]">
                        {s.icon}
                    </div>
                ))}
            </div>
        );
    }

    return null;
}
