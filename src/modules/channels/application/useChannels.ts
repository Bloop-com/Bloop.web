/**
 * useChannels Hook
 * TanStack Query hook for channel operations
 */

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useChannelRepository } from '@/core/di';
import { queryKeys } from '@/core/query';
import type {
    Channel,
    ChannelId,
    ServerId,
    CreateChannelDTO,
    UpdateChannelDTO,
} from '@/core/di/repositories';

// === QUERIES ===

export function useChannels(serverId: ServerId) {
    const repo = useChannelRepository();

    return useQuery({
        queryKey: queryKeys.channels.byServer(serverId),
        queryFn: () => repo.getChannels(serverId),
        enabled: !!serverId,
    });
}

export function useChannel(id: ChannelId) {
    const repo = useChannelRepository();

    return useQuery({
        queryKey: queryKeys.channels.detail(id),
        queryFn: () => repo.getChannelById(id),
        enabled: !!id,
    });
}

// === MUTATIONS ===

export function useCreateChannel(serverId: ServerId) {
    const repo = useChannelRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateChannelDTO) => repo.createChannel(serverId, data),
        onSuccess: (newChannel) => {
            // Add to cache
            queryClient.setQueryData<Channel[]>(
                queryKeys.channels.byServer(serverId),
                (old) => old ? [...old, newChannel] : [newChannel]
            );
        },
    });
}

export function useUpdateChannel() {
    const repo = useChannelRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: ChannelId; data: UpdateChannelDTO }) =>
            repo.updateChannel(id, data),
        onSuccess: (updated) => {
            // Update cache
            queryClient.setQueryData(queryKeys.channels.detail(updated.id), updated);
            // Invalidate list (we don't know the serverId here)
            queryClient.invalidateQueries({ queryKey: queryKeys.channels.all });
        },
    });
}

export function useDeleteChannel(serverId: ServerId) {
    const repo = useChannelRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: ChannelId) => repo.deleteChannel(id),
        onSuccess: (_, id) => {
            // Remove from cache
            queryClient.removeQueries({ queryKey: queryKeys.channels.detail(id) });
            queryClient.setQueryData<Channel[]>(
                queryKeys.channels.byServer(serverId),
                (old) => old?.filter(c => c.id !== id) ?? []
            );
        },
    });
}

export function useReorderChannels(serverId: ServerId) {
    const repo = useChannelRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (channelIds: ChannelId[]) => repo.reorderChannels(serverId, channelIds),
        onMutate: async (channelIds) => {
            await queryClient.cancelQueries({ queryKey: queryKeys.channels.byServer(serverId) });

            const previous = queryClient.getQueryData<Channel[]>(queryKeys.channels.byServer(serverId));

            if (previous) {
                // Reorder optimistically
                const reordered = channelIds
                    .map(id => previous.find(c => c.id === id))
                    .filter((c): c is Channel => !!c);

                queryClient.setQueryData(queryKeys.channels.byServer(serverId), reordered);
            }

            return { previous };
        },
        onError: (err, variables, context) => {
            if (context?.previous) {
                queryClient.setQueryData(queryKeys.channels.byServer(serverId), context.previous);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.channels.byServer(serverId) });
        },
    });
}

// === HELPERS ===

/**
 * Group channels by type (text, voice, announcement)
 */
export function useChannelsGrouped(serverId: ServerId) {
    const { data: channels, ...rest } = useChannels(serverId);

    const grouped = channels ? {
        announcement: channels.filter(c => c.type === 'announcement'),
        text: channels.filter(c => c.type === 'text'),
        voice: channels.filter(c => c.type === 'voice'),
    } : null;

    return { data: grouped, channels, ...rest };
}
