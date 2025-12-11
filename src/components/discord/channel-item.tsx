"use client";

import * as React from "react";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/utils";
import { Icons } from "./material-icon";
import type { Channel } from "./types";

interface ChannelItemProps {
    channel: Channel;
    isActive: boolean;
    onClick?: () => void;
}

export function ChannelItem({ channel, isActive, onClick }: ChannelItemProps) {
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
                channel.unread && !isActive && "text-on-surface font-semibold"
            )}
        >
            <span className={cn(
                "transition-colors",
                isActive ? "text-on-surface" : "text-on-surface-variant group-hover:text-on-surface"
            )}>
                {icons[channel.type]}
            </span>
            <span className="flex-1 text-left truncate">{channel.name}</span>
            {channel.mentions && channel.mentions > 0 && (
                <Badge className="h-5 min-w-5 px-1.5 bg-error text-on-error text-xs">
                    {channel.mentions}
                </Badge>
            )}
        </button>
    );
}
