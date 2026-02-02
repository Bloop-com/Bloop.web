/**
 * useOptimisticMessages Hook
 * 
 * React 19 hook for optimistic message sending with instant UI updates.
 * Provides the "WhatsApp/Discord" feel where messages appear immediately.
 * 
 * Features:
 * - Instant UI update with pending state (opacity 0.7)
 * - Automatic rollback on failure
 * - Error toast notification
 * - Integration with TanStack Query cache
 */

'use client';

import * as React from 'react';
import { useOptimistic, useTransition } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { sendMessageAction, type SendMessageInput, type SendMessageResult } from '../actions';
import type { Message, ChannelId } from '../../domain';
import { chatQueryKeys } from '../useChatQueries';

// === TYPES ===

interface OptimisticMessage extends Message {
    /** True if message is pending server confirmation */
    isPending: boolean;
    /** True if message failed to send */
    isFailed: boolean;
    /** Temporary client-side ID */
    optimisticId: string;
}

interface UseOptimisticMessagesOptions {
    channelId: ChannelId;
    currentUserId: string;
    currentUserName: string;
    currentUserAvatar?: string | null;
}

interface UseOptimisticMessagesReturn {
    /** Messages with optimistic additions */
    optimisticMessages: Message[];
    /** Send a message optimistically */
    sendMessage: (content: string, replyTo?: Message | null) => Promise<SendMessageResult>;
    /** Whether a send is in progress */
    isSending: boolean;
}

// === HOOK IMPLEMENTATION ===

export function useOptimisticMessages({
    channelId,
    currentUserId,
    currentUserName,
    currentUserAvatar,
}: UseOptimisticMessagesOptions): UseOptimisticMessagesReturn {
    const queryClient = useQueryClient();
    const [isPending, startTransition] = useTransition();

    // Get current messages from cache
    const getMessages = React.useCallback((): Message[] => {
        return queryClient.getQueryData<Message[]>(chatQueryKeys.messages(channelId)) || [];
    }, [queryClient, channelId]);

    // Optimistic state: pending messages not yet confirmed
    const [pendingMessages, setPendingMessages] = React.useState<OptimisticMessage[]>([]);

    // Combined messages: cached + pending
    const optimisticMessages = React.useMemo(() => {
        const cached = getMessages();
        // Filter out duplicates (in case server responded before we cleared pending)
        const pendingIds = new Set(pendingMessages.map(m => m.optimisticId));
        const confirmedIds = new Set(cached.map(m => m.id));

        const stillPending = pendingMessages.filter(
            m => !confirmedIds.has(m.optimisticId) && !confirmedIds.has(m.id)
        );

        return [...cached, ...stillPending];
    }, [getMessages, pendingMessages]);

    // Send message with optimistic update
    const sendMessage = React.useCallback(
        async (content: string, replyTo?: Message | null): Promise<SendMessageResult> => {
            const trimmedContent = content.trim();
            if (!trimmedContent) {
                return { success: false, error: 'Message cannot be empty' };
            }

            // Create optimistic message
            const optimisticId = `optimistic-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
            const optimisticMessage: OptimisticMessage = {
                id: optimisticId,
                optimisticId,
                author: {
                    name: currentUserName,
                    avatar: currentUserAvatar || '👤',
                    isOnline: true,
                },
                content: trimmedContent,
                timestamp: new Date().toLocaleTimeString('tr-TR', {
                    hour: '2-digit',
                    minute: '2-digit',
                }),
                reactions: [],
                replyTo: replyTo ? {
                    id: replyTo.id,
                    author: replyTo.author.name,
                    content: replyTo.content.substring(0, 50) + (replyTo.content.length > 50 ? '...' : ''),
                } : undefined,
                isPending: true,
                isFailed: false,
            };

            // Immediately add to pending (instant UI update)
            setPendingMessages(prev => [...prev, optimisticMessage]);

            // Call server action
            let result: SendMessageResult;

            try {
                result = await sendMessageAction({
                    channelId,
                    content: trimmedContent,
                    replyToId: replyTo?.id,
                });
            } catch (error) {
                result = {
                    success: false,
                    error: 'Network error: Could not send message',
                };
            }

            if (result.success) {
                // Success: Remove from pending, invalidate cache to get server version
                setPendingMessages(prev => prev.filter(m => m.optimisticId !== optimisticId));

                // Add confirmed message to cache
                queryClient.setQueryData<Message[]>(
                    chatQueryKeys.messages(channelId),
                    (old = []) => [
                        ...old,
                        {
                            ...optimisticMessage,
                            id: result.messageId!,
                            isPending: false,
                            isFailed: false,
                        } as Message,
                    ]
                );
            } else {
                // Failure: Mark as failed, show toast
                setPendingMessages(prev =>
                    prev.map(m =>
                        m.optimisticId === optimisticId
                            ? { ...m, isPending: false, isFailed: true }
                            : m
                    )
                );

                toast.error('Mesaj gönderilemedi', {
                    description: result.error || 'Tekrar deneyin',
                    action: {
                        label: 'Tekrar Dene',
                        onClick: () => {
                            // Remove failed message
                            setPendingMessages(prev => prev.filter(m => m.optimisticId !== optimisticId));
                            // Retry
                            sendMessage(trimmedContent, replyTo);
                        },
                    },
                });
            }

            return result;
        },
        [channelId, currentUserId, currentUserName, currentUserAvatar, queryClient]
    );

    return {
        optimisticMessages,
        sendMessage,
        isSending: isPending || pendingMessages.some(m => m.isPending),
    };
}
