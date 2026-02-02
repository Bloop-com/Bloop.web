"use client";

import * as React from "react";
import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuSeparator,
    ContextMenuTrigger,
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import type { ServerFolder as ServerFolderType } from "@/modules/chat/domain";

interface ServerFolderProps {
    folder: ServerFolderType;
    activeServerId: string;
    onServerChange?: (serverId: string) => void;
    onToggle?: (folderId: string) => void;
}

export function ServerFolder({
    folder,
    activeServerId,
    onServerChange,
    onToggle,
}: ServerFolderProps) {
    const isExpanded = folder.isExpanded ?? false;
    const hasActiveServer = folder.servers.some(s => s.id === activeServerId);

    // Calculate total mentions and unread
    const totalMentions = folder.servers.reduce((acc, s) => acc + (s.mentions || 0), 0);
    const hasUnread = folder.servers.some(s => s.unreadCount || s.hasNotification);

    // Get first 4 server icons for preview
    const previewServers = folder.servers.slice(0, 4);

    const folderButton = (
        <div className="relative group">

            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onToggle?.(folder.id);
                }}
                className={cn(
                    "w-12 h-12 rounded-2xl flex flex-wrap items-center justify-center gap-0.5 p-1 transition-all duration-300 relative overflow-hidden",
                    isExpanded
                        ? "bg-surface-container-highest ring-2 ring-primary/50"
                        : "bg-surface-container-high hover:bg-surface-container-highest"
                )}
                style={{
                    backgroundColor: folder.color ? `${folder.color}20` : undefined,
                }}
            >
                {/* Mini server icons grid */}
                {previewServers.map((server) => (
                    <div
                        key={server.id}
                        className="w-5 h-5 rounded-md bg-surface-container flex items-center justify-center text-[10px] overflow-hidden"
                        style={{
                            backgroundColor: server.color || undefined,
                        }}
                    >
                        {server.icon}
                    </div>
                ))}

                {/* Glow effect when active */}
                {hasActiveServer && (
                    <div className="absolute inset-0 bg-primary/10 blur-xl" />
                )}
            </button>

            {/* Notification badge */}
            {!isExpanded && (totalMentions > 0 || hasUnread) && (
                <div className={cn(
                    "absolute -bottom-0.5 -right-0.5 rounded-full border-4 border-sidebar flex items-center justify-center z-10",
                    totalMentions > 0
                        ? "min-w-5 h-5 px-1 bg-error text-on-error text-xs font-bold"
                        : "w-3 h-3 bg-on-surface"
                )}>
                    {totalMentions > 0 ? (totalMentions > 99 ? "99+" : totalMentions) : null}
                </div>
            )}
        </div>
    );

    return (
        <ContextMenu>
            <TooltipProvider delayDuration={0}>
                <Tooltip>
                    <ContextMenuTrigger asChild>
                        <TooltipTrigger asChild>
                            {folderButton}
                        </TooltipTrigger>
                    </ContextMenuTrigger>
                    <TooltipContent side="right" className="bg-surface-container-highest border-outline-variant">
                        <p className="font-semibold">{folder.name}</p>
                        <p className="text-xs text-on-surface-variant">{folder.servers.length} sunucu</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>

            <ContextMenuContent className="w-56">
                <ContextMenuItem>
                    Klasörü Okundu Olarak İşaretle
                </ContextMenuItem>

                <ContextMenuItem>
                    Klasör Ayarları
                </ContextMenuItem>

                <ContextMenuSeparator />

                <ContextMenuItem destructive>
                    Klasörü Sil
                </ContextMenuItem>
            </ContextMenuContent>
        </ContextMenu>
    );
}
