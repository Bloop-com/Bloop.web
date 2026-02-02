"use client";

import * as React from "react";
import { ScrollArea } from "@/components/ui";
import { ChannelItem } from "./channel-item";
import { UserPanel } from "./user-panel";
import { Icons } from "./material-icon";
import type { Channel, User } from "@/modules/chat/domain";

interface ChannelSidebarProps {
    serverName: string;
    channels: Channel[];
    activeChannelId: string;
    currentUser: User;
    onChannelChange?: (channelId: string) => void;
}

export function ChannelSidebar({
    serverName,
    channels,
    activeChannelId,
    currentUser,
    onChannelChange,
}: ChannelSidebarProps) {
    const textChannels = channels.filter((c) => c.type !== "voice");
    const voiceChannels = channels.filter((c) => c.type === "voice");

    return (
        <div className="w-60 bg-surface-container flex flex-col">
            {/* Server Header */}
            <button className="h-12 px-4 flex items-center justify-between border-b border-outline-variant/30 hover:bg-surface-container-high transition-colors">
                <h2 className="font-bold text-on-surface truncate">{serverName}</h2>
                <Icons.ChevronDown size="sm" />
            </button>

            {/* Channel List */}
            <ScrollArea className="flex-1 px-2">
                <div className="py-3">
                    {/* Text Channels */}
                    <ChannelCategory
                        title="Metin Kanalları"
                        channels={textChannels}
                        activeChannelId={activeChannelId}
                        onChannelChange={onChannelChange}
                    />

                    {/* Voice Channels */}
                    <ChannelCategory
                        title="Ses Kanalları"
                        channels={voiceChannels}
                        activeChannelId={activeChannelId}
                        onChannelChange={onChannelChange}
                    />
                </div>
            </ScrollArea>

            {/* User Panel */}
            <UserPanel user={currentUser} />
        </div>
    );
}

interface ChannelCategoryProps {
    title: string;
    channels: Channel[];
    activeChannelId: string;
    onChannelChange?: (channelId: string) => void;
}

function ChannelCategory({
    title,
    channels,
    activeChannelId,
    onChannelChange
}: ChannelCategoryProps) {
    const [isCollapsed, setIsCollapsed] = React.useState(false);

    if (channels.length === 0) return null;

    return (
        <div className="mb-4">
            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="flex items-center justify-between w-full px-1 mb-1 group"
            >
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider hover:text-on-surface transition-colors flex items-center gap-0.5">
                    <span className={`transition-transform ${isCollapsed ? '-rotate-90' : ''}`}>
                        <Icons.ChevronDown size="sm" />
                    </span>
                    {title}
                </span>
                <span className="text-on-surface-variant hover:text-on-surface opacity-0 group-hover:opacity-100 transition-opacity">
                    <Icons.Add size="sm" />
                </span>
            </button>
            {!isCollapsed && (
                <div className="space-y-0.5">
                    {channels.map((channel) => (
                        <ChannelItem
                            key={channel.id}
                            channel={channel}
                            isActive={channel.id === activeChannelId}
                            onClick={() => onChannelChange?.(channel.id)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
