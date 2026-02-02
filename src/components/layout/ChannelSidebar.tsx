/**
 * ChannelSidebar - Server channel navigation
 * 
 * Discord-style channel list with categories.
 * Uses lucide-react exclusively for icons.
 * 
 * Design: M3 Navigation Drawer
 */

'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Hash, Volume2, Megaphone, MessagesSquare, ChevronDown, Settings, UserPlus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getChannelsForServer, getServerById, MOCK_CATEGORIES } from '@/lib/mock';
import type { Channel, ChannelType } from '@/modules/channel';

// === CHANNEL ICON MAP ===

const CHANNEL_ICONS: Record<ChannelType, React.ReactNode> = {
    text: <Hash size={20} />,
    voice: <Volume2 size={20} />,
    announcement: <Megaphone size={20} />,
    forum: <MessagesSquare size={20} />,
    stage: <Volume2 size={20} />,
};

// === CHANNEL ITEM ===

interface ChannelItemProps {
    channel: Channel;
    serverId: string;
    isActive: boolean;
}

function ChannelItem({ channel, serverId, isActive }: ChannelItemProps) {
    return (
        <Link
            href={`/${serverId}/${channel.id}`}
            className={cn(
                'group flex items-center gap-2 px-2 py-1.5 mx-2 rounded-md transition-colors duration-100',
                isActive
                    ? 'bg-surface-container-highest text-on-surface'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
            )}
        >
            <span className="shrink-0 opacity-70">
                {CHANNEL_ICONS[channel.type]}
            </span>
            <span className="flex-1 truncate text-sm font-medium">
                {channel.name}
            </span>
            {channel.unreadCount && channel.unreadCount > 0 && !isActive && (
                <span className="w-5 h-5 rounded-full bg-primary text-on-primary text-xs font-bold flex items-center justify-center">
                    {channel.unreadCount > 9 ? '9+' : channel.unreadCount}
                </span>
            )}
        </Link>
    );
}

// === CATEGORY ===

interface CategoryProps {
    name: string;
    children: React.ReactNode;
    defaultOpen?: boolean;
}

function Category({ name, children, defaultOpen = true }: CategoryProps) {
    const [isOpen, setIsOpen] = React.useState(defaultOpen);

    return (
        <div className="mt-4 first:mt-0">
            <button
                className="flex items-center gap-1 px-2 py-1 w-full text-left group"
                onClick={() => setIsOpen(!isOpen)}
            >
                <ChevronDown
                    size={12}
                    className={cn(
                        'transition-transform duration-200 text-on-surface-variant',
                        !isOpen && '-rotate-90'
                    )}
                />
                <span className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant group-hover:text-on-surface transition-colors">
                    {name}
                </span>
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                    >
                        {children}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// === SERVER HEADER ===

interface ServerHeaderProps {
    serverName: string;
}

function ServerHeader({ serverName }: ServerHeaderProps) {
    return (
        <div
            className="h-12 px-4 flex items-center justify-between border-b shrink-0"
            style={{ borderColor: 'var(--md-sys-color-outline-variant)' }}
        >
            <h2 className="font-semibold text-on-surface truncate">
                {serverName}
            </h2>
            <button
                className="p-1.5 rounded-md hover:bg-surface-container-high transition-colors"
                title="Sunucu Ayarları"
            >
                <ChevronDown size={18} className="text-on-surface-variant" />
            </button>
        </div>
    );
}

// === CHANNEL SIDEBAR ===

interface ChannelSidebarProps {
    serverId: string;
}

export function ChannelSidebar({ serverId }: ChannelSidebarProps) {
    const params = useParams();
    const activeChannelId = params.channelId as string | undefined;

    const server = getServerById(serverId);
    const channels = getChannelsForServer(serverId);
    const categories = MOCK_CATEGORIES.filter((c) => c.serverId === serverId);

    if (!server) {
        return (
            <div className="w-60 bg-surface-container flex items-center justify-center text-on-surface-variant">
                Server not found
            </div>
        );
    }

    // Group channels by category
    const channelsByCategory = React.useMemo(() => {
        const grouped: Record<string, Channel[]> = {};
        const uncategorized: Channel[] = [];

        channels.forEach((channel) => {
            if (channel.parentId) {
                if (!grouped[channel.parentId]) grouped[channel.parentId] = [];
                grouped[channel.parentId].push(channel);
            } else {
                uncategorized.push(channel);
            }
        });

        return { grouped, uncategorized };
    }, [channels]);

    return (
        <aside
            className="w-60 flex flex-col shrink-0 overflow-hidden"
            style={{ backgroundColor: 'var(--md-sys-color-surface-container)' }}
        >
            <ServerHeader serverName={server.name} />

            <nav className="flex-1 overflow-y-auto py-2 scrollbar-thin">
                {/* Uncategorized channels */}
                {channelsByCategory.uncategorized.map((channel) => (
                    <ChannelItem
                        key={channel.id}
                        channel={channel}
                        serverId={serverId}
                        isActive={activeChannelId === channel.id}
                    />
                ))}

                {/* Categorized channels */}
                {categories.map((category) => (
                    <Category key={category.id} name={category.name}>
                        {channelsByCategory.grouped[category.id]?.map((channel) => (
                            <ChannelItem
                                key={channel.id}
                                channel={channel}
                                serverId={serverId}
                                isActive={activeChannelId === channel.id}
                            />
                        ))}
                    </Category>
                ))}
            </nav>

            {/* User Area */}
            <div
                className="h-14 px-2 flex items-center gap-2 border-t shrink-0"
                style={{
                    backgroundColor: 'var(--md-sys-color-surface-container-low)',
                    borderColor: 'var(--md-sys-color-outline-variant)',
                }}
            >
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary text-sm font-medium">
                    D
                </div>
                <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-on-surface truncate">Demo User</div>
                    <div className="text-xs text-on-surface-variant">Çevrimiçi</div>
                </div>
                <button className="p-1.5 rounded-md hover:bg-surface-container-high transition-colors">
                    <Settings size={18} className="text-on-surface-variant" />
                </button>
            </div>
        </aside>
    );
}
