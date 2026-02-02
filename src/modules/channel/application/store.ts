/**
 * Channel Module - Application Layer
 * 
 * State management and hooks for channel selection.
 */

'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Channel, ChannelId, ChannelCategory } from '../domain';

// === STORE INTERFACE ===

interface ChannelState {
    channels: Channel[];
    categories: ChannelCategory[];
    activeChannelId: ChannelId | null;
    isLoading: boolean;
}

interface ChannelActions {
    setChannels: (channels: Channel[]) => void;
    setCategories: (categories: ChannelCategory[]) => void;
    setActiveChannel: (channelId: ChannelId | null) => void;
    addChannel: (channel: Channel) => void;
    toggleCategory: (categoryId: string) => void;
}

type ChannelStore = ChannelState & ChannelActions;

// === STORE ===

export const useChannelStore = create<ChannelStore>()(
    persist(
        (set) => ({
            channels: [],
            categories: [],
            activeChannelId: null,
            isLoading: false,

            setChannels: (channels) => set({ channels }),
            setCategories: (categories) => set({ categories }),
            setActiveChannel: (channelId) => set({ activeChannelId: channelId }),
            addChannel: (channel) => set((state) => ({
                channels: [...state.channels, channel]
            })),
            toggleCategory: (categoryId) => set((state) => ({
                categories: state.categories.map((c) =>
                    c.id === categoryId ? { ...c, isCollapsed: !c.isCollapsed } : c
                ),
            })),
        }),
        {
            name: 'bloop-channels',
            partialize: (state) => ({ activeChannelId: state.activeChannelId }),
        }
    )
);

// === HOOKS ===

export function useChannels(serverId?: string): Channel[] {
    const channels = useChannelStore((state) => state.channels);
    if (!serverId) return channels;
    return channels.filter((c) => c.serverId === serverId);
}

export function useCategories(serverId?: string): ChannelCategory[] {
    const categories = useChannelStore((state) => state.categories);
    if (!serverId) return categories;
    return categories.filter((c) => c.serverId === serverId);
}

export function useActiveChannel(): Channel | null {
    const channels = useChannelStore((state) => state.channels);
    const activeId = useChannelStore((state) => state.activeChannelId);
    return channels.find((c) => c.id === activeId) || null;
}

export function useActiveChannelId(): ChannelId | null {
    return useChannelStore((state) => state.activeChannelId);
}

export function useChannelActions() {
    const setChannels = useChannelStore((state) => state.setChannels);
    const setCategories = useChannelStore((state) => state.setCategories);
    const setActiveChannel = useChannelStore((state) => state.setActiveChannel);
    const addChannel = useChannelStore((state) => state.addChannel);
    const toggleCategory = useChannelStore((state) => state.toggleCategory);
    return { setChannels, setCategories, setActiveChannel, addChannel, toggleCategory };
}
