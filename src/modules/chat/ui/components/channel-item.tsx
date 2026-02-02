"use client";

import * as React from "react";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/utils";
import { Icons } from "./material-icon";
import { useChatStore } from "@/modules/chat/application";
import type { Channel } from "@/modules/chat/domain";

interface ChannelItemProps {
    channel: Channel;
    isActive: boolean;
    onClick?: () => void;
}

export function ChannelItem({ channel, isActive, onClick }: ChannelItemProps) {
    // Client-only badge state to avoid hydration mismatch
    const [clientUnreadCount, setClientUnreadCount] = React.useState(0);

    // Subscribe to store changes with hydration-aware initialization
    React.useEffect(() => {
        // Function to read and update count
        const updateCount = () => {
            const count = useChatStore.getState().unreadCounts[channel.id] ?? 0;
            setClientUnreadCount(count);
        };

        // Initial read
        updateCount();

        // Retry after a delay to catch async hydration
        const hydrationTimeout = setTimeout(updateCount, 100);

        // Subscribe to changes - single callback pattern
        const unsubscribe = useChatStore.subscribe((state) => {
            const count = state.unreadCounts[channel.id] ?? 0;
            setClientUnreadCount(count);
        });

        return () => {
            clearTimeout(hydrationTimeout);
            unsubscribe();
        };
    }, [channel.id]);

    const hasUnread = clientUnreadCount > 0;

    const icons = {
        text: <Icons.Hash size="sm" />,
        voice: <Icons.VolumeUp size="sm" />,
        announcement: <Icons.Campaign size="sm" />,
    };

    return (
        <button
            onClick={onClick}
            className={cn(
                "w-full flex items-center gap-2 px-2 py-1.5 rounded-m text-sm transition-all duration-200 group",
                isActive
                    ? "bg-surface-container-highest text-on-surface font-medium"
                    : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface",
                hasUnread && !isActive && "text-on-surface font-semibold"
            )}
        >
            <span className={cn(
                "transition-colors",
                isActive ? "text-on-surface" : "text-on-surface-variant group-hover:text-on-surface"
            )}>
                {icons[channel.type]}
            </span>
            <span className="flex-1 text-left truncate">{channel.name}</span>
            {hasUnread && !isActive && (
                <Badge className="h-5 min-w-5 px-1.5 bg-error text-on-error text-xs font-bold">
                    {clientUnreadCount}
                </Badge>
            )}
        </button>
    );
}
