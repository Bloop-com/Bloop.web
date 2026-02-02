/**
 * Chat Queries - React Query hooks for data fetching
 * 
 * SRP: Only query hooks (data fetching), no mutations
 */

"use client";

import { useQuery } from "@tanstack/react-query";
import { getChatRepository } from "@/modules/chat/infrastructure/api";

// === QUERY KEYS ===
export const chatQueryKeys = {
    all: ["chat"] as const,
    sidebarItems: () => [...chatQueryKeys.all, "sidebar"] as const,
    channels: (serverId: string) => [...chatQueryKeys.all, "channels", serverId] as const,
    messages: (channelId: string) => [...chatQueryKeys.all, "messages", channelId] as const,
    members: (serverId: string) => [...chatQueryKeys.all, "members", serverId] as const,
};

// === SIDEBAR ITEMS QUERY ===
export function useSidebarItems() {
    const repository = getChatRepository();

    return useQuery({
        queryKey: chatQueryKeys.sidebarItems(),
        queryFn: async () => {
            return repository.getSidebarItems();
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 30, // 30 minutes (formerly cacheTime)
    });
}

// === CHANNELS QUERY ===
export function useChannels(serverId: string | null) {
    const repository = getChatRepository();

    return useQuery({
        queryKey: chatQueryKeys.channels(serverId ?? ""),
        queryFn: async () => repository.getChannels(serverId!),
        enabled: !!serverId,
    });
}

// === MESSAGES QUERY ===
export function useMessages(channelId: string | null) {
    const repository = getChatRepository();

    return useQuery({
        queryKey: chatQueryKeys.messages(channelId ?? ""),
        queryFn: async () => repository.getMessages(channelId!),
        enabled: !!channelId,
    });
}

// === MEMBERS QUERY ===
export function useMembers(serverId: string | null) {
    const repository = getChatRepository();

    return useQuery({
        queryKey: chatQueryKeys.members(serverId ?? ""),
        queryFn: async () => repository.getMembers(serverId!),
        enabled: !!serverId,
    });
}
