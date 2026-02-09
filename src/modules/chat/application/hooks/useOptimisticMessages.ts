/**
 * useOptimisticMessages Hook
 * 
 * React 19 hook for optimistic message operations with instant UI updates.
 * Provides the "WhatsApp/Discord" feel where messages appear immediately.
 * 
 * PHASE 7: Now accepts CLIENT-GENERATED IDs for guaranteed key uniqueness.
 * 
 * Features:
 * - Instant UI update with pending state (opacity 0.7)
 * - Automatic rollback on failure
 * - Error toast notification
 * - Integration with TanStack Query cache
 * - Full CRUD operations: Add, Edit, Delete, React
 */

'use client';

import * as React from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { sendMessageAction, type SendMessageInput, type SendMessageResult } from '../actions';
import type { Message, ChannelId, GifData, Sticker, Attachment } from '../../domain';
import { chatQueryKeys } from '../useChatQueries';

// === TYPES ===

interface OptimisticMessage extends Message {
    /** True if message is pending server confirmation */
    isPending?: boolean;
    /** True if message failed to send */
    isFailed?: boolean;
    /** Client-generated ID for React key stability */
    clientId?: string;
}

type MessageType = 'text' | 'gif' | 'sticker' | 'image' | 'file';

interface SendMessageOptions {
    type?: MessageType;
    /** 🚨 CLIENT-GENERATED ID - Pass from ChatArea for key stability */
    clientId?: string;
    gif?: GifData;
    sticker?: Sticker;
    attachments?: Attachment[];
    replyTo?: Message | null;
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
    sendMessage: (content: string, options?: SendMessageOptions) => Promise<SendMessageResult>;
    /** Edit a message optimistically */
    editMessage: (messageId: string, newContent: string) => void;
    /** Delete a message optimistically */
    deleteMessage: (messageId: string) => void;
    /** Add/toggle a reaction optimistically */
    addReaction: (messageId: string, emoji: string) => void;
    /** Whether a send is in progress */
    isSending: boolean;
}

// === HELPER: Generate Unique ID (Fallback only) ===

function generateFallbackId(): string {
    // Use crypto.randomUUID if available (all modern browsers)
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return `fallback-${crypto.randomUUID()}`;
    }
    // Fallback: timestamp + random string
    return `fallback-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

// === HOOK IMPLEMENTATION ===

export function useOptimisticMessages({
    channelId,
    currentUserId,
    currentUserName,
    currentUserAvatar,
}: UseOptimisticMessagesOptions): UseOptimisticMessagesReturn {
    const queryClient = useQueryClient();

    // Get current messages from cache
    const getMessages = React.useCallback((): Message[] => {
        return queryClient.getQueryData<Message[]>(chatQueryKeys.messages(channelId)) || [];
    }, [queryClient, channelId]);

    // Update messages in cache
    const updateMessages = React.useCallback((updater: (messages: Message[]) => Message[]) => {
        queryClient.setQueryData<Message[]>(
            chatQueryKeys.messages(channelId),
            (old = []) => updater(old)
        );
    }, [queryClient, channelId]);

    // Optimistic state: pending messages not yet confirmed
    const [pendingMessages, setPendingMessages] = React.useState<OptimisticMessage[]>([]);
    const [isSending, setIsSending] = React.useState(false);

    // Combined messages: cached + pending
    const optimisticMessages = React.useMemo(() => {
        const cached = getMessages();
        // Filter out duplicates (in case server responded before we cleared pending)
        const confirmedIds = new Set(cached.map(m => m.id));

        const stillPending = pendingMessages.filter(
            m => !confirmedIds.has(m.clientId || '') && !confirmedIds.has(m.id)
        );

        return [...cached, ...stillPending];
    }, [getMessages, pendingMessages]);

    // === SEND MESSAGE ===
    const sendMessage = React.useCallback(
        async (content: string, options: SendMessageOptions = {}): Promise<SendMessageResult> => {
            const trimmedContent = content.trim();
            const { type = 'text', clientId, gif, sticker, attachments, replyTo } = options;

            // Text messages require content, media messages don't
            if (type === 'text' && !trimmedContent) {
                return { success: false, error: 'Message cannot be empty' };
            }

            setIsSending(true);

            // ==========================================
            // 🚨 USE CLIENT-GENERATED ID OR FALLBACK
            // The clientId should be passed from ChatArea
            // This ensures React key uniqueness BEFORE async
            // ==========================================
            const messageId = clientId || generateFallbackId();

            // 🚨 PHASE 8: Determine reply type from original message
            const getReplyType = (msg: Message): 'text' | 'gif' | 'sticker' | 'image' | 'video' | 'audio' | 'document' => {
                if (msg.gif) return 'gif';
                if (msg.sticker) return 'sticker';
                if (msg.image) return 'image';
                if (msg.attachments && msg.attachments.length > 0) {
                    return msg.attachments[0].type;
                }
                return 'text';
            };

            const optimisticMessage: OptimisticMessage = {
                id: messageId,
                clientId: messageId,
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
                gif,
                sticker,
                attachments,
                replyTo: replyTo ? {
                    id: replyTo.id,
                    author: replyTo.author.name,
                    content: replyTo.content.substring(0, 50) + (replyTo.content.length > 50 ? '...' : ''),
                    type: getReplyType(replyTo), // 🚨 CRITICAL: Add type for proper display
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
                    content: trimmedContent || '[media]', // Placeholder for media messages
                    replyToId: replyTo?.id,
                    type,
                });
            } catch (error) {
                result = {
                    success: false,
                    error: 'Network error: Could not send message',
                };
            }

            setIsSending(false);

            if (result.success && result.messageId) {
                // Success: Remove from pending, add confirmed to cache
                setPendingMessages(prev => prev.filter(m => m.clientId !== messageId));

                // Add confirmed message to cache with server ID
                // Check if clientId already exists (avoid duplicates)
                updateMessages((old) => {
                    const existingIndex = old.findIndex(m =>
                        (m as OptimisticMessage).clientId === messageId || m.id === messageId
                    );

                    const confirmedMessage = {
                        ...optimisticMessage,
                        id: result.messageId!, // Use server-assigned ID
                        clientId: messageId, // Keep for dedup
                        isPending: false,
                        isFailed: false,
                    } as Message;

                    if (existingIndex >= 0) {
                        // Update existing message (already in cache)
                        const updated = [...old];
                        updated[existingIndex] = confirmedMessage;
                        return updated;
                    }
                    // Add new message
                    return [...old, confirmedMessage];
                });
            } else {
                // Failure: Mark as failed, show toast
                setPendingMessages(prev =>
                    prev.map(m =>
                        m.clientId === messageId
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
                            setPendingMessages(prev => prev.filter(m => m.clientId !== messageId));
                            // Retry with NEW client ID
                            sendMessage(trimmedContent, { ...options, clientId: generateFallbackId() });
                        },
                    },
                });
            }

            return result;
        },
        [channelId, currentUserId, currentUserName, currentUserAvatar, updateMessages]
    );

    // === EDIT MESSAGE ===
    const editMessage = React.useCallback(
        (messageId: string, newContent: string) => {
            if (!newContent.trim()) {
                toast.error('Mesaj boş olamaz');
                return;
            }

            // Optimistically update in cache
            updateMessages((messages) =>
                messages.map((msg) =>
                    msg.id === messageId
                        ? { ...msg, content: newContent.trim(), isEdited: true }
                        : msg
                )
            );

            // TODO: In production, call server action here
            console.log('[useOptimisticMessages] Edit message:', messageId, newContent);
        },
        [updateMessages]
    );

    // === DELETE MESSAGE ===
    const deleteMessage = React.useCallback(
        (messageId: string) => {
            // Optimistically remove from cache
            updateMessages((messages) => messages.filter((msg) => msg.id !== messageId));

            // Also remove from pending if it was optimistic
            setPendingMessages(prev => prev.filter(m => m.id !== messageId && m.clientId !== messageId));

            // TODO: In production, call server action here
            console.log('[useOptimisticMessages] Delete message:', messageId);

            toast.success('Mesaj silindi');
        },
        [updateMessages]
    );

    // === ADD/TOGGLE REACTION ===
    const addReaction = React.useCallback(
        (messageId: string, emoji: string) => {
            updateMessages((messages) =>
                messages.map((msg) => {
                    if (msg.id !== messageId) return msg;

                    const existingReactions = msg.reactions || [];
                    const existingReaction = existingReactions.find((r) => r.emoji === emoji);

                    if (existingReaction?.reactedByMe) {
                        // Remove reaction
                        const newCount = existingReaction.count - 1;
                        const newUsers = (existingReaction.users || []).filter(u => u !== currentUserName);

                        if (newCount <= 0) {
                            return {
                                ...msg,
                                reactions: existingReactions.filter((r) => r.emoji !== emoji),
                            };
                        }
                        return {
                            ...msg,
                            reactions: existingReactions.map((r) =>
                                r.emoji === emoji
                                    ? { ...r, count: newCount, reactedByMe: false, users: newUsers }
                                    : r
                            ),
                        };
                    } else if (existingReaction) {
                        // Increment existing reaction
                        const newUsers = [...(existingReaction.users || []), currentUserName];
                        return {
                            ...msg,
                            reactions: existingReactions.map((r) =>
                                r.emoji === emoji
                                    ? { ...r, count: r.count + 1, reactedByMe: true, users: newUsers }
                                    : r
                            ),
                        };
                    } else {
                        // Add new reaction
                        return {
                            ...msg,
                            reactions: [
                                ...existingReactions,
                                { emoji, count: 1, reactedByMe: true, users: [currentUserName] }
                            ],
                        };
                    }
                })
            );

            // TODO: In production, call server action here
            console.log('[useOptimisticMessages] Add reaction:', messageId, emoji);
        },
        [updateMessages, currentUserName]
    );

    return {
        optimisticMessages,
        sendMessage,
        editMessage,
        deleteMessage,
        addReaction,
        isSending: isSending || pendingMessages.some(m => m.isPending),
    };
}
