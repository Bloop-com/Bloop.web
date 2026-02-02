/**
 * useChatArea - Custom hook for ChatArea component
 * Combines all state and actions needed for the chat area
 * Eliminates prop drilling by providing a single interface
 */

"use client";

import { useCallback } from "react";
import { useChannel } from "@/providers";
import {
    useChatStore,
    useMessages,
    useSendMessage,
    useEditMessage,
    useDeleteMessage,
    useToggleReaction,
} from "@/modules/chat/application";
import { mockCurrentUser } from "@/modules/chat/infrastructure/mock-data";

export function useChatArea() {
    // Get active channel from context
    const { activeChannelId, channels } = useChannel();
    const activeChannel = channels.find((c) => c.id === activeChannelId) || channels[0];

    // Message input state from store
    const messageInput = useChatStore((state) => state.messageInput);
    const setMessageInput = useChatStore((state) => state.setMessageInput);
    const clearMessageInput = useChatStore((state) => state.clearMessageInput);
    const recentEmojis = useChatStore((state) => state.recentEmojis);
    const addRecentEmoji = useChatStore((state) => state.addRecentEmoji);

    // Messages from React Query
    const { data: messages = [], isLoading: isMessagesLoading } = useMessages(activeChannelId);

    // Mutations
    const sendMessageMutation = useSendMessage();
    const editMessageMutation = useEditMessage();
    const deleteMessageMutation = useDeleteMessage();
    const toggleReactionMutation = useToggleReaction();

    // Current user info
    const currentUsername = mockCurrentUser.name;

    // Action handlers
    const handleSendMessage = useCallback((replyTo?: { id: string; author: string; content: string } | null) => {
        if (messageInput.trim() && activeChannelId) {
            sendMessageMutation.mutate({
                channelId: activeChannelId,
                content: messageInput.trim(),
                author: {
                    name: mockCurrentUser.name,
                    avatar: mockCurrentUser.avatar,
                    isOnline: true,
                },
                replyTo: replyTo ?? undefined,
            });
            clearMessageInput();
        }
    }, [messageInput, activeChannelId, sendMessageMutation, clearMessageInput]);

    // GIF message handler
    const handleSendGif = useCallback((gif: { url: string; width: number; height: number; title?: string }, replyTo?: { id: string; author: string; content: string } | null) => {
        if (activeChannelId) {
            sendMessageMutation.mutate({
                channelId: activeChannelId,
                content: "", // No text content for GIF messages
                author: {
                    name: mockCurrentUser.name,
                    avatar: mockCurrentUser.avatar,
                    isOnline: true,
                },
                gif: {
                    url: gif.url,
                    width: gif.width,
                    height: gif.height,
                    title: gif.title,
                },
                replyTo: replyTo ?? undefined,
            });
        }
    }, [activeChannelId, sendMessageMutation]);

    // Sticker message handler
    const handleSendSticker = useCallback((sticker: { id: string; name: string; url: string; packId: string }, replyTo?: { id: string; author: string; content: string } | null) => {
        if (activeChannelId) {
            sendMessageMutation.mutate({
                channelId: activeChannelId,
                content: "", // No text content for sticker messages
                author: {
                    name: mockCurrentUser.name,
                    avatar: mockCurrentUser.avatar,
                    isOnline: true,
                },
                sticker: {
                    id: sticker.id,
                    name: sticker.name,
                    url: sticker.url,
                    packId: sticker.packId,
                },
                replyTo: replyTo ?? undefined,
            });
        }
    }, [activeChannelId, sendMessageMutation]);

    const handleEditMessage = useCallback(
        (messageId: string, newContent: string) => {
            if (activeChannelId) {
                editMessageMutation.mutate({
                    channelId: activeChannelId,
                    messageId,
                    newContent,
                });
            }
        },
        [activeChannelId, editMessageMutation]
    );

    const handleDeleteMessage = useCallback(
        (messageId: string) => {
            if (activeChannelId) {
                deleteMessageMutation.mutate({
                    channelId: activeChannelId,
                    messageId,
                });
            }
        },
        [activeChannelId, deleteMessageMutation]
    );

    const handleReactMessage = useCallback(
        (messageId: string, emoji: string) => {
            if (activeChannelId) {
                toggleReactionMutation.mutate({
                    channelId: activeChannelId,
                    messageId,
                    emoji,
                    userId: currentUsername,
                });
                addRecentEmoji(emoji);
            }
        },
        [activeChannelId, toggleReactionMutation, currentUsername, addRecentEmoji]
    );

    return {
        // Data
        channel: activeChannel,
        messages,
        isMessagesLoading,

        // Message input
        messageInput,
        onMessageInputChange: setMessageInput,

        // User info
        currentUsername,
        recentEmojis,

        // Actions
        onSendMessage: handleSendMessage,
        onSendGif: handleSendGif,
        onSendSticker: handleSendSticker,
        onEditMessage: handleEditMessage,
        onDeleteMessage: handleDeleteMessage,
        onReactMessage: handleReactMessage,

        // Mutation states
        isSending: sendMessageMutation.isPending,
    };
}
