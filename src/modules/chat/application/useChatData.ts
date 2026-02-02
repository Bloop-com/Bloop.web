/**
 * Chat Module - Combined Chat Data Hook
 * 
 * Convenience hook that aggregates all common chat data and actions
 * Re-exports individual hooks for granular access
 */

"use client";

import { useChatStore } from "./store";
import {
    useSidebarItems,
    useChannels,
    useMessages,
    useMembers,
} from "./useChatQueries";
import { useUpdateSidebarItems } from "./useChatMutations";

/**
 * Combined chat data hook
 * Provides all common data and actions in a single hook
 */
export function useChatData() {
    const activeServerId = useChatStore((state) => state.activeServerId);
    const activeChannelId = useChatStore((state) => state.activeChannelId);
    const setActiveServer = useChatStore((state) => state.setActiveServer);
    const setActiveChannel = useChatStore((state) => state.setActiveChannel);
    const toggleFolder = useChatStore((state) => state.toggleFolder);

    const sidebarQuery = useSidebarItems();
    const channelsQuery = useChannels(activeServerId);
    const messagesQuery = useMessages(activeChannelId);
    const membersQuery = useMembers(activeServerId);
    const updateSidebarMutation = useUpdateSidebarItems();

    return {
        // Data
        sidebarItems: sidebarQuery.data ?? [],
        channels: channelsQuery.data ?? [],
        messages: messagesQuery.data ?? [],
        members: membersQuery.data ?? [],

        // Active selections
        activeServerId,
        activeChannelId,

        // Loading states
        isLoading: sidebarQuery.isLoading,
        isChannelsLoading: channelsQuery.isLoading,
        isMessagesLoading: messagesQuery.isLoading,

        // Error states
        error: sidebarQuery.error,

        // Actions
        setActiveServer,
        setActiveChannel,
        toggleFolder,
        updateSidebarItems: updateSidebarMutation.mutate,
    };
}
