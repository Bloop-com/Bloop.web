/**
 * Real-Time Chat Sync Hook
 * 
 * Synchronizes WebSocket events with TanStack Query cache.
 * 
 * Strategy:
 * - NEW messages: Append directly to cache (optimistic)
 * - UPDATED messages: Update in-place in cache
 * - DELETED messages: Remove from cache
 * - REACTIONS: Update the specific message
 * 
 * This keeps the UI instantly reactive while maintaining
 * TanStack Query as the source of truth for server state.
 */

'use client';

import { useEffect, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRealTimeService, useRealTimeConnection } from './RealTimeProvider';
import type { RealTimeEventMap } from './IRealTimeService';

// Import your domain types
import type { Message, ChannelId } from '@/modules/chat';

// === QUERY KEY FACTORY ===
// Must match your existing query keys in useChatQueries.ts

const chatQueryKeys = {
    messages: (channelId: string) => ['messages', channelId] as const,
    channels: (serverId: string) => ['channels', serverId] as const,
    members: (serverId: string) => ['members', serverId] as const,
};

// === MAIN SYNC HOOK ===

interface UseRealtimeChatSyncOptions {
    channelId: ChannelId;
    enabled?: boolean;
}

export function useRealtimeChatSync({
    channelId,
    enabled = true,
}: UseRealtimeChatSyncOptions) {
    const queryClient = useQueryClient();
    const realtime = useRealTimeService();
    const { isConnected } = useRealTimeConnection();

    // === HANDLERS ===

    const handleNewMessage = useCallback(
        (data: RealTimeEventMap['message:new']) => {
            if (data.channelId !== channelId) return;

            // Append new message to cache
            queryClient.setQueryData<Message[]>(
                chatQueryKeys.messages(channelId),
                (oldMessages) => {
                    if (!oldMessages) return [data.message as Message];

                    // Prevent duplicates (in case of race conditions)
                    const exists = oldMessages.some((m) => m.id === (data.message as Message).id);
                    if (exists) return oldMessages;

                    return [...oldMessages, data.message as Message];
                }
            );
        },
        [channelId, queryClient]
    );

    const handleMessageUpdate = useCallback(
        (data: RealTimeEventMap['message:update']) => {
            if (data.channelId !== channelId) return;

            queryClient.setQueryData<Message[]>(
                chatQueryKeys.messages(channelId),
                (oldMessages) => {
                    if (!oldMessages) return oldMessages;

                    return oldMessages.map((msg) =>
                        msg.id === data.messageId
                            ? { ...msg, content: data.content, isEdited: true }
                            : msg
                    );
                }
            );
        },
        [channelId, queryClient]
    );

    const handleMessageDelete = useCallback(
        (data: RealTimeEventMap['message:delete']) => {
            if (data.channelId !== channelId) return;

            queryClient.setQueryData<Message[]>(
                chatQueryKeys.messages(channelId),
                (oldMessages) => {
                    if (!oldMessages) return oldMessages;
                    return oldMessages.filter((msg) => msg.id !== data.messageId);
                }
            );
        },
        [channelId, queryClient]
    );

    const handleReaction = useCallback(
        (data: RealTimeEventMap['message:reaction']) => {
            if (data.channelId !== channelId) return;

            queryClient.setQueryData<Message[]>(
                chatQueryKeys.messages(channelId),
                (oldMessages) => {
                    if (!oldMessages) return oldMessages;

                    return oldMessages.map((msg) => {
                        if (msg.id !== data.messageId) return msg;

                        const reactions = [...(msg.reactions || [])];
                        const existingIndex = reactions.findIndex((r) => r.emoji === data.emoji);

                        if (data.action === 'add') {
                            if (existingIndex >= 0) {
                                reactions[existingIndex] = {
                                    ...reactions[existingIndex],
                                    count: reactions[existingIndex].count + 1,
                                    users: [...(reactions[existingIndex].users || []), data.userId],
                                };
                            } else {
                                reactions.push({
                                    emoji: data.emoji,
                                    count: 1,
                                    users: [data.userId],
                                    reactedByMe: false, // Will be updated by local state
                                });
                            }
                        } else {
                            if (existingIndex >= 0) {
                                const reaction = reactions[existingIndex];
                                if (reaction.count <= 1) {
                                    reactions.splice(existingIndex, 1);
                                } else {
                                    reactions[existingIndex] = {
                                        ...reaction,
                                        count: reaction.count - 1,
                                        users: (reaction.users || []).filter((u) => u !== data.userId),
                                    };
                                }
                            }
                        }

                        return { ...msg, reactions };
                    });
                }
            );
        },
        [channelId, queryClient]
    );

    // === SUBSCRIPTIONS ===

    useEffect(() => {
        if (!enabled || !isConnected) return;

        // Join the channel for events
        realtime.joinChannel(channelId).catch(console.error);

        // Subscribe to events
        const unsubNewMessage = realtime.on('message:new', handleNewMessage);
        const unsubUpdateMessage = realtime.on('message:update', handleMessageUpdate);
        const unsubDeleteMessage = realtime.on('message:delete', handleMessageDelete);
        const unsubReaction = realtime.on('message:reaction', handleReaction);

        return () => {
            realtime.leaveChannel(channelId);
            unsubNewMessage();
            unsubUpdateMessage();
            unsubDeleteMessage();
            unsubReaction();
        };
    }, [
        channelId,
        enabled,
        isConnected,
        realtime,
        handleNewMessage,
        handleMessageUpdate,
        handleMessageDelete,
        handleReaction,
    ]);
}

// === TYPING INDICATOR HOOK ===

interface UseTypingIndicatorOptions {
    channelId: ChannelId;
    debounceMs?: number;
}

interface TypingUser {
    userId: string;
    startedAt: number;
}

export function useTypingIndicator({
    channelId,
    debounceMs = 3000,
}: UseTypingIndicatorOptions) {
    const realtime = useRealTimeService();
    const { isConnected } = useRealTimeConnection();

    // Track who is typing
    const [typingUsers, setTypingUsers] = useState<TypingUser[]>([]);

    // Clean up stale typing indicators
    useEffect(() => {
        const interval = setInterval(() => {
            const now = Date.now();
            setTypingUsers((prev) =>
                prev.filter((user) => now - user.startedAt < debounceMs)
            );
        }, 1000);

        return () => clearInterval(interval);
    }, [debounceMs]);

    // Listen for typing events
    useEffect(() => {
        if (!isConnected) return;

        const unsubscribe = realtime.on('user:typing', (data) => {
            if (data.channelId !== channelId) return;

            setTypingUsers((prev) => {
                if (data.isTyping) {
                    // Add or update typing user
                    const exists = prev.find((u) => u.userId === data.userId);
                    if (exists) {
                        return prev.map((u) =>
                            u.userId === data.userId ? { ...u, startedAt: Date.now() } : u
                        );
                    }
                    return [...prev, { userId: data.userId, startedAt: Date.now() }];
                } else {
                    // Remove typing user
                    return prev.filter((u) => u.userId !== data.userId);
                }
            });
        });

        return unsubscribe;
    }, [channelId, isConnected, realtime]);

    // Emit typing status
    const setTyping = useCallback(
        (isTyping: boolean, userId: string) => {
            if (!isConnected) return;
            realtime.emit('user:typing', { channelId, userId, isTyping });
        },
        [channelId, isConnected, realtime]
    );

    return {
        typingUsers,
        setTyping,
        isAnyoneTyping: typingUsers.length > 0,
    };
}

// Fix: Import useState for useTypingIndicator
import { useState } from 'react';
