"use client";

import * as React from "react";
import { useChannel } from "@/providers";
import { Icons } from "@/modules/chat/ui/components/material-icon";

// Channel descriptions
const channelDescriptions: Record<string, string> = {
    "ss-sessizlik": "Sessizce takıl, spam yapma 🤫",
    "genel": "Genel sohbet kanalı",
    "oyun-sohbet": "Oyun hakkında konuşalım 🎮",
};

export function ChannelTitle() {
    const { activeChannelId, channels } = useChannel();
    const channel = channels.find((c) => c.id === activeChannelId) || channels[0];

    if (!channel) return null;

    const description = channelDescriptions[channel.name] || "";

    return (
        <div className="flex items-center gap-3 min-w-0 group">
            {/* Channel name with M3 Expressive styling */}
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-surface-container-high/0 hover:bg-surface-container-high/80 transition-all duration-200 ease-emphasized cursor-pointer group/name">
                <span className="text-primary transition-transform duration-200 ease-emphasized group-hover/name:scale-110">
                    <Icons.Hash size="md" />
                </span>
                <span className="font-semibold text-on-surface text-title-medium tracking-tight">
                    {channel.name}
                </span>
            </div>

            {/* Divider with M3 styling */}
            {description && (
                <>
                    <div className="w-px h-5 bg-outline-variant/40 transition-opacity duration-200 group-hover:opacity-60" />

                    {/* Description with subtle styling */}
                    <span className="text-body-small text-on-surface-variant/80 truncate transition-colors duration-200 group-hover:text-on-surface-variant">
                        {description}
                    </span>
                </>
            )}
        </div>
    );
}
