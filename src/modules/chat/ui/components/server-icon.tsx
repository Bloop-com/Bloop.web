"use client";

import * as React from "react";
import {
    ContextMenu,
    ContextMenuCheckboxItem,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuSeparator,
    ContextMenuSub,
    ContextMenuSubContent,
    ContextMenuSubTrigger,
    ContextMenuTrigger,
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";
import { useChatStore } from "@/modules/chat/application";
import type { Server } from "@/modules/chat/domain";

interface ServerIconProps {
    server: Server;
    isActive: boolean;
    onClick?: () => void;
    /** If true, skip the home button - no context menu for home */
    isHome?: boolean;
}

export function ServerIcon({ server, isActive, onClick, isHome }: ServerIconProps) {
    const [hideMutedChannels, setHideMutedChannels] = React.useState(false);

    // Client-only badge state to avoid hydration mismatch
    const [clientUnreadCount, setClientUnreadCount] = React.useState(0);

    // Subscribe to store changes with hydration-aware initialization
    React.useEffect(() => {
        // Function to read and update total count
        const updateCount = () => {
            const counts = useChatStore.getState().unreadCounts;
            const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
            setClientUnreadCount(total);
        };

        // Initial read
        updateCount();

        // Retry after a delay to catch async hydration
        const hydrationTimeout = setTimeout(updateCount, 100);

        // Subscribe to changes - single callback pattern
        const unsubscribe = useChatStore.subscribe((state) => {
            const total = Object.values(state.unreadCounts).reduce((sum, count) => sum + count, 0);
            setClientUnreadCount(total);
        });

        return () => {
            clearTimeout(hydrationTimeout);
            unsubscribe();
        };
    }, []);

    // Display values
    const displayUnreadCount = clientUnreadCount;
    const hasMentions = server.mentions && server.mentions > 0;
    const hasUnread = displayUnreadCount > 0 || hasMentions;

    const iconButton = (
        <div className="relative group">

            <button
                onClick={onClick}
                className={cn(
                    "w-12 h-12 flex items-center justify-center text-xl font-semibold transition-all duration-300 relative overflow-hidden rounded-2xl",
                    isActive
                        ? "bg-primary text-primary-foreground shadow-e2"
                        : "bg-surface-container-high text-on-surface-variant hover:bg-primary hover:text-primary-foreground"
                )}
            >
                {server.icon}
                {/* Glow effect */}
                {isActive && (
                    <div className="absolute inset-0 bg-primary/20 blur-xl" />
                )}
            </button>

            {/* Notification badge - from store */}
            {!isActive && hasUnread && (
                <div className={cn(
                    "absolute -bottom-0.5 -right-0.5 rounded-full border-4 border-sidebar flex items-center justify-center",
                    hasMentions
                        ? "min-w-5 h-5 px-1 bg-error text-on-error text-xs font-bold"
                        : displayUnreadCount > 0
                            ? "min-w-5 h-5 px-1 bg-error text-on-error text-xs font-bold"
                            : "w-3 h-3 bg-on-surface"
                )}>
                    {hasMentions
                        ? (server.mentions! > 99 ? "99+" : server.mentions)
                        : displayUnreadCount > 0
                            ? (displayUnreadCount > 99 ? "99+" : displayUnreadCount)
                            : null
                    }
                </div>
            )}
        </div>
    );

    // Home button - no context menu, just tooltip
    if (isHome) {
        return (
            <TooltipProvider delayDuration={0}>
                <Tooltip>
                    <TooltipTrigger asChild>
                        {iconButton}
                    </TooltipTrigger>
                    <TooltipContent side="right" className="bg-surface-container-highest border-outline-variant">
                        <p className="font-semibold">{server.name}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        );
    }

    // Regular server - with context menu
    return (
        <ContextMenu>
            <TooltipProvider delayDuration={0}>
                <Tooltip>
                    <ContextMenuTrigger asChild>
                        <TooltipTrigger asChild>
                            {iconButton}
                        </TooltipTrigger>
                    </ContextMenuTrigger>
                    <TooltipContent side="right" className="bg-surface-container-highest border-outline-variant">
                        <p className="font-semibold">{server.name}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>

            <ContextMenuContent className="w-56">
                {/* Mark as Read */}
                <ContextMenuItem>
                    Okunmuş Olarak İşaretle
                </ContextMenuItem>

                <ContextMenuSeparator />

                {/* Invite */}
                <ContextMenuItem className="justify-between">
                    Sunucuya Davet Et
                    <Plus className="h-4 w-4 text-on-surface-variant" />
                </ContextMenuItem>

                <ContextMenuSeparator />

                {/* Mute Server */}
                <ContextMenuSub>
                    <ContextMenuSubTrigger>
                        Sunucuyu Sustur
                    </ContextMenuSubTrigger>
                    <ContextMenuSubContent>
                        <ContextMenuItem>15 Dakika</ContextMenuItem>
                        <ContextMenuItem>1 Saat</ContextMenuItem>
                        <ContextMenuItem>8 Saat</ContextMenuItem>
                        <ContextMenuItem>24 Saat</ContextMenuItem>
                        <ContextMenuItem>Açana Kadar</ContextMenuItem>
                    </ContextMenuSubContent>
                </ContextMenuSub>

                {/* Notification Settings */}
                <ContextMenuSub>
                    <ContextMenuSubTrigger>
                        <div className="flex flex-col items-start">
                            <span>Bildirim Ayarları</span>
                            <span className="text-xs text-on-surface-variant">Bütün Mesajlar</span>
                        </div>
                    </ContextMenuSubTrigger>
                    <ContextMenuSubContent>
                        <ContextMenuItem>Bütün Mesajlar</ContextMenuItem>
                        <ContextMenuItem>Sadece @mentions</ContextMenuItem>
                        <ContextMenuItem>Hiçbiri</ContextMenuItem>
                    </ContextMenuSubContent>
                </ContextMenuSub>

                {/* Hide Muted Channels */}
                <ContextMenuCheckboxItem
                    checked={hideMutedChannels}
                    onCheckedChange={setHideMutedChannels}
                >
                    Sust. Kanalları Gizle
                </ContextMenuCheckboxItem>

                <ContextMenuSeparator />

                {/* Server Settings */}
                <ContextMenuSub>
                    <ContextMenuSubTrigger>
                        Sunucu Ayarları
                    </ContextMenuSubTrigger>
                    <ContextMenuSubContent>
                        <ContextMenuItem>Genel Bakış</ContextMenuItem>
                        <ContextMenuItem>Roller</ContextMenuItem>
                        <ContextMenuItem>Emoji</ContextMenuItem>
                        <ContextMenuItem>Moderasyon</ContextMenuItem>
                    </ContextMenuSubContent>
                </ContextMenuSub>

                {/* Privacy Settings */}
                <ContextMenuItem>
                    Gizlilik Ayarları
                </ContextMenuItem>

                {/* Edit Server Profile */}
                <ContextMenuItem>
                    Sunucu Başına Profilini Düzenle
                </ContextMenuItem>

                {/* Create Event */}
                <ContextMenuItem>
                    Etkinlik Oluştur
                </ContextMenuItem>

                <ContextMenuSeparator />

                {/* Leave Server */}
                <ContextMenuItem destructive>
                    Sunucudan Ayrıl
                </ContextMenuItem>
            </ContextMenuContent>
        </ContextMenu>
    );
}
