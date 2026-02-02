/**
 * Chat Mutations - React Query mutation hooks
 * 
 * SRP: Only mutation hooks (data modification), no queries
 */

"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getChatRepository } from "@/modules/chat/infrastructure/api";
import { chatQueryKeys } from "./useChatQueries";
import type { Message, Author, GifData, Sticker, SidebarItem } from "@/modules/chat/domain";

// === SIDEBAR MUTATION ===

export function useUpdateSidebarItems() {
    const queryClient = useQueryClient();
    const repository = getChatRepository();

    return useMutation({
        mutationFn: (items: SidebarItem[]) => repository.updateSidebarItems(items),
        onMutate: async (newItems) => {
            await queryClient.cancelQueries({ queryKey: chatQueryKeys.sidebarItems() });
            const previous = queryClient.getQueryData<SidebarItem[]>(chatQueryKeys.sidebarItems());
            queryClient.setQueryData(chatQueryKeys.sidebarItems(), newItems);
            return { previous };
        },
        onError: (_err, _newItems, context) => {
            if (context?.previous) {
                queryClient.setQueryData(chatQueryKeys.sidebarItems(), context.previous);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: chatQueryKeys.sidebarItems() });
        },
    });
}

// === MESSAGE MUTATIONS ===

export interface SendMessageParams {
    channelId: string;
    content: string;
    author: Author;
    gif?: GifData;
    sticker?: Sticker;
    replyTo?: { id: string; author: string; content: string };
}

export function useSendMessage() {
    const queryClient = useQueryClient();
    const repository = getChatRepository();

    return useMutation({
        mutationFn: ({ channelId, content, author, gif, sticker, replyTo }: SendMessageParams) =>
            repository.sendMessage(channelId, content, author, gif, sticker, replyTo),
        onSuccess: (newMessage, { channelId }) => {
            queryClient.setQueryData(
                chatQueryKeys.messages(channelId),
                (old: Message[] | undefined) => [...(old || []), newMessage]
            );
        },
        onSettled: (_data, _error, { channelId }) => {
            queryClient.invalidateQueries({ queryKey: chatQueryKeys.messages(channelId) });
        },
    });
}

export interface EditMessageParams {
    channelId: string;
    messageId: string;
    newContent: string;
}

export function useEditMessage() {
    const queryClient = useQueryClient();
    const repository = getChatRepository();

    return useMutation({
        mutationFn: ({ messageId, newContent }: EditMessageParams) =>
            repository.editMessage(messageId, newContent),
        onMutate: async ({ channelId, messageId, newContent }) => {
            await queryClient.cancelQueries({ queryKey: chatQueryKeys.messages(channelId) });
            const previous = queryClient.getQueryData<Message[]>(chatQueryKeys.messages(channelId));

            queryClient.setQueryData(
                chatQueryKeys.messages(channelId),
                (old: Message[] | undefined) =>
                    old?.map((m) =>
                        m.id === messageId ? { ...m, content: newContent, isEdited: true } : m
                    )
            );

            return { previous, channelId };
        },
        onError: (_err, _vars, context) => {
            if (context?.previous) {
                queryClient.setQueryData(chatQueryKeys.messages(context.channelId), context.previous);
            }
        },
        onSettled: (_data, _error, { channelId }) => {
            queryClient.invalidateQueries({ queryKey: chatQueryKeys.messages(channelId) });
        },
    });
}

export interface DeleteMessageParams {
    channelId: string;
    messageId: string;
}

export function useDeleteMessage() {
    const queryClient = useQueryClient();
    const repository = getChatRepository();

    return useMutation({
        mutationFn: ({ messageId }: DeleteMessageParams) =>
            repository.deleteMessage(messageId),
        onMutate: async ({ channelId, messageId }) => {
            await queryClient.cancelQueries({ queryKey: chatQueryKeys.messages(channelId) });
            const previous = queryClient.getQueryData<Message[]>(chatQueryKeys.messages(channelId));

            queryClient.setQueryData(
                chatQueryKeys.messages(channelId),
                (old: Message[] | undefined) => old?.filter((m) => m.id !== messageId)
            );

            return { previous, channelId };
        },
        onError: (_err, _vars, context) => {
            if (context?.previous) {
                queryClient.setQueryData(chatQueryKeys.messages(context.channelId), context.previous);
            }
        },
        onSettled: (_data, _error, { channelId }) => {
            queryClient.invalidateQueries({ queryKey: chatQueryKeys.messages(channelId) });
        },
    });
}

export interface ToggleReactionParams {
    channelId: string;
    messageId: string;
    emoji: string;
    userId: string;
}

export function useToggleReaction() {
    const queryClient = useQueryClient();
    const repository = getChatRepository();

    return useMutation({
        mutationFn: ({ messageId, emoji, userId }: ToggleReactionParams) =>
            repository.toggleReaction(messageId, emoji, userId),
        onSettled: (_data, _error, { channelId }) => {
            queryClient.invalidateQueries({ queryKey: chatQueryKeys.messages(channelId) });
        },
    });
}
