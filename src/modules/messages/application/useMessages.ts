/**
 * useMessages Hook
 * TanStack Query hook for message operations with optimistic updates
 */

'use client';

import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { useMessageRepository } from '@/core/di';
import { queryKeys } from '@/core/query';
import type { ApiResponse } from '@/core/http/types';
import type {
    Message,
    Attachment,
    ChannelId,
    MessageId,
    SendMessageDTO,
} from '@/core/di/repositories';

// === QUERIES ===

export function useMessages(channelId: ChannelId) {
    const repo = useMessageRepository();

    return useInfiniteQuery({
        queryKey: queryKeys.messages.byChannel(channelId),
        queryFn: ({ pageParam }) => repo.getMessages(channelId, pageParam),
        initialPageParam: undefined as string | undefined,
        getNextPageParam: (lastPage) => lastPage.meta?.pagination?.nextCursor ?? undefined,
        getPreviousPageParam: (firstPage) => firstPage.meta?.pagination?.prevCursor ?? undefined,
        enabled: !!channelId,
    });
}

export function useMessage(id: MessageId) {
    const repo = useMessageRepository();

    return useQuery({
        queryKey: queryKeys.messages.detail(id),
        queryFn: () => repo.getMessageById(id),
        enabled: !!id,
    });
}

export function useSearchMessages(channelId: ChannelId, query: string) {
    const repo = useMessageRepository();

    return useQuery({
        queryKey: queryKeys.messages.search(channelId, query),
        queryFn: () => repo.searchMessages(channelId, query),
        enabled: !!channelId && !!query && query.length >= 2,
    });
}

// === HELPER: Flatten infinite query pages ===

export function useFlatMessages(channelId: ChannelId) {
    const query = useMessages(channelId);

    const messages = query.data?.pages.flatMap(page => page.data) ?? [];

    return {
        ...query,
        messages,
    };
}

// === MUTATIONS ===

export function useSendMessage(channelId: ChannelId) {
    const repo = useMessageRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: SendMessageDTO) => repo.sendMessage(channelId, data),
        onMutate: async (newMessage) => {
            // Cancel outgoing refetches
            await queryClient.cancelQueries({ queryKey: queryKeys.messages.byChannel(channelId) });

            // Create optimistic message
            const optimisticMessage: Message = {
                id: `optimistic-${newMessage.clientId}`,
                channelId,
                author: {
                    id: 'user-current',
                    name: 'stheneboina', // TODO: Get from auth
                    avatar: 'S',
                    isOnline: true,
                },
                content: newMessage.content,
                timestamp: new Date().toISOString(),
                attachments: newMessage.attachments,
                clientId: newMessage.clientId,
                isPending: true,
            };

            // Add to cache
            queryClient.setQueryData<{ pages: ApiResponse<Message[]>[] }>(
                queryKeys.messages.byChannel(channelId),
                (old) => {
                    if (!old) return old;

                    // Add to last page
                    const newPages = [...old.pages];
                    const lastPageIndex = newPages.length - 1;
                    newPages[lastPageIndex] = {
                        ...newPages[lastPageIndex],
                        data: [...newPages[lastPageIndex].data, optimisticMessage],
                    };

                    return { ...old, pages: newPages };
                }
            );

            return { optimisticMessage };
        },
        onSuccess: (serverMessage, variables, context) => {
            // Replace optimistic message with server response
            queryClient.setQueryData<{ pages: ApiResponse<Message[]>[] }>(
                queryKeys.messages.byChannel(channelId),
                (old) => {
                    if (!old) return old;

                    return {
                        ...old,
                        pages: old.pages.map(page => ({
                            ...page,
                            data: page.data.map(msg =>
                                msg.clientId === variables.clientId ? serverMessage : msg
                            ),
                        })),
                    };
                }
            );
        },
        onError: (err, variables, context) => {
            // Mark as failed instead of removing
            queryClient.setQueryData<{ pages: ApiResponse<Message[]>[] }>(
                queryKeys.messages.byChannel(channelId),
                (old) => {
                    if (!old) return old;

                    return {
                        ...old,
                        pages: old.pages.map(page => ({
                            ...page,
                            data: page.data.map(msg =>
                                msg.clientId === variables.clientId
                                    ? { ...msg, isPending: false, isFailed: true }
                                    : msg
                            ),
                        })),
                    };
                }
            );
        },
    });
}

export function useUpdateMessage() {
    const repo = useMessageRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, content }: { id: MessageId; content: string }) =>
            repo.updateMessage(id, content),
        onSuccess: (updated) => {
            // Update in all channel caches
            queryClient.invalidateQueries({ queryKey: queryKeys.messages.all });
        },
    });
}

export function useDeleteMessage(channelId: ChannelId) {
    const repo = useMessageRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: MessageId) => repo.deleteMessage(id),
        onMutate: async (id) => {
            await queryClient.cancelQueries({ queryKey: queryKeys.messages.byChannel(channelId) });

            // Remove optimistically
            queryClient.setQueryData<{ pages: ApiResponse<Message[]>[] }>(
                queryKeys.messages.byChannel(channelId),
                (old) => {
                    if (!old) return old;

                    return {
                        ...old,
                        pages: old.pages.map(page => ({
                            ...page,
                            data: page.data.filter(msg => msg.id !== id),
                        })),
                    };
                }
            );
        },
        onError: () => {
            // Refetch on error
            queryClient.invalidateQueries({ queryKey: queryKeys.messages.byChannel(channelId) });
        },
    });
}

// === REACTIONS ===

export function useAddReaction(channelId: ChannelId) {
    const repo = useMessageRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ messageId, emoji }: { messageId: MessageId; emoji: string }) =>
            repo.addReaction(messageId, emoji),
        onMutate: async ({ messageId, emoji }) => {
            // Optimistic update
            queryClient.setQueryData<{ pages: ApiResponse<Message[]>[] }>(
                queryKeys.messages.byChannel(channelId),
                (old) => {
                    if (!old) return old;

                    return {
                        ...old,
                        pages: old.pages.map(page => ({
                            ...page,
                            data: page.data.map(msg => {
                                if (msg.id !== messageId) return msg;

                                const reactions = [...(msg.reactions || [])];
                                const existing = reactions.find(r => r.emoji === emoji);

                                if (existing) {
                                    existing.count++;
                                    existing.reactedByMe = true;
                                } else {
                                    reactions.push({ emoji, count: 1, reactedByMe: true, userIds: ['user-current'] });
                                }

                                return { ...msg, reactions };
                            }),
                        })),
                    };
                }
            );
        },
    });
}

export function useRemoveReaction(channelId: ChannelId) {
    const repo = useMessageRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ messageId, emoji }: { messageId: MessageId; emoji: string }) =>
            repo.removeReaction(messageId, emoji),
        onMutate: async ({ messageId, emoji }) => {
            // Optimistic update
            queryClient.setQueryData<{ pages: ApiResponse<Message[]>[] }>(
                queryKeys.messages.byChannel(channelId),
                (old) => {
                    if (!old) return old;

                    return {
                        ...old,
                        pages: old.pages.map(page => ({
                            ...page,
                            data: page.data.map(msg => {
                                if (msg.id !== messageId) return msg;

                                let reactions = [...(msg.reactions || [])];
                                const existing = reactions.find(r => r.emoji === emoji);

                                if (existing) {
                                    existing.count--;
                                    existing.reactedByMe = false;
                                    if (existing.count <= 0) {
                                        reactions = reactions.filter(r => r.emoji !== emoji);
                                    }
                                }

                                return { ...msg, reactions };
                            }),
                        })),
                    };
                }
            );
        },
    });
}

// === ATTACHMENTS ===

export function useUploadAttachment(channelId: ChannelId) {
    const repo = useMessageRepository();

    return useMutation({
        mutationFn: (file: File) => repo.uploadAttachment(channelId, file),
    });
}
