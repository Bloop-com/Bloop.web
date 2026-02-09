/**
 * ChatArea - Main chat area component
 * 
 * PHASE 7: Client-side UUID generation for guaranteed unique keys.
 * 
 * Features:
 * - VirtualizedMessageList for performance
 * - Real-time WebSocket sync (mock mode)
 * - Optimistic message sending with CLIENT-GENERATED IDs
 * - Edit, Delete, Reactions - all instant
 * - GIF & Sticker support
 * - File attachments
 * - Typing indicators
 * 
 * Design: Material Design 3 Expressive with motion tokens
 */

"use client";

import * as React from "react";
import { MessageInput, type AttachedFile } from "./message-input";
import { WelcomeMessage } from "./WelcomeMessage";
import { VirtualizedMessageList } from "./VirtualizedMessageList";
import { NewMessageIndicator } from "./NewMessageIndicator";
import { TypingBubble, useTypingUsers } from "./TypingBubble";
import { useScrollBehavior } from "../hooks/useScrollBehavior";

// Real-time infrastructure
import {
    useRealTimeService,
    useRealTimeConnection,
    useRealtimeChatSync,
} from "@/shared/infrastructure/realtime";

// Identity module
import { useCurrentUser, useIdentityActions } from "@/modules/identity";

// Optimistic messages - React 19 pattern with full CRUD
import { useOptimisticMessages } from "../../application/hooks/useOptimisticMessages";

// Import from chat-area sub-components
import {
    DragDropOverlay,
    useDragDrop,
    useReplyState,
    type ChatAreaProps,
} from "./chat-area-parts";

// Re-export types
export type { ChatAreaProps };

// ==========================================
// 🚨 CLIENT-SIDE UUID GENERATOR
// This MUST be called in the client component BEFORE
// any server action to ensure React key uniqueness
// ==========================================
function generateClientId(): string {
    // Use crypto.randomUUID if available (all modern browsers)
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return `client-${crypto.randomUUID()}`;
    }
    // Fallback for older environments
    return `client-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

export function ChatArea({
    channel,
    messages,
    messageInput,
    currentUsername,
    recentEmojis,
    onMessageInputChange,
    onSendMessage,
    onSendGif,
    onSendSticker,
    onEditMessage,
    onDeleteMessage,
    onReactMessage,
    onSendWithAttachments,
}: ChatAreaProps) {
    const {
        unreadCount,
        firstUnreadIndex,
        scrollToBottom,
    } = useScrollBehavior(channel.id, messages.length);

    // Identity - get current user
    const currentUser = useCurrentUser();
    const { initializeMock } = useIdentityActions();

    // Initialize mock user if not set
    React.useEffect(() => {
        if (!currentUser) {
            initializeMock();
        }
    }, [currentUser, initializeMock]);

    // Determine username for message alignment
    const effectiveUsername = currentUser?.displayName || currentUsername;

    // Use extracted hooks
    const {
        isDragging,
        attachedFiles,
        removeFile,
        clearFiles,
        dragHandlers,
    } = useDragDrop();

    const {
        replyingTo,
        highlightedMessageId,
        handleReply,
        handleCancelReply,
        handleReplyClick,
    } = useReplyState();

    // Real-time connection
    const { isConnected } = useRealTimeConnection();
    const realTimeService = useRealTimeService();

    // Typing users management
    const { typingUserNames, addTypingUser, removeTypingUser } = useTypingUsers();

    // Optimistic messages - React 19 pattern with full CRUD
    const {
        optimisticMessages,
        sendMessage,
        editMessage,
        deleteMessage,
        addReaction,
        isSending,
    } = useOptimisticMessages({
        channelId: channel.id,
        currentUserId: currentUser?.id || 'guest',
        currentUserName: effectiveUsername,
        currentUserAvatar: currentUser?.avatar,
    });

    // Combine server messages with optimistic ones
    const displayMessages = React.useMemo(() => {
        // If we have optimistic messages, merge them with server messages
        if (optimisticMessages.length > 0) {
            const serverMessageIds = new Set(messages.map(m => m.id));
            const newOptimistic = optimisticMessages.filter(m => !serverMessageIds.has(m.id));
            return [...messages, ...newOptimistic];
        }
        return messages;
    }, [messages, optimisticMessages]);

    // Sync real-time events with the query cache
    useRealtimeChatSync({
        channelId: channel.id,
        enabled: isConnected,
    });

    // Join channel on mount
    React.useEffect(() => {
        if (isConnected) {
            realTimeService.joinChannel(channel.id);
            return () => {
                realTimeService.leaveChannel(channel.id);
            };
        }
    }, [isConnected, realTimeService, channel.id]);

    // Subscribe to typing events
    React.useEffect(() => {
        if (!isConnected) return;

        const unsubscribe = realTimeService.on('user:typing', (data) => {
            if (data.channelId !== channel.id) return;

            if (data.isTyping) {
                addTypingUser(data.userId, data.userId);
            } else {
                removeTypingUser(data.userId);
            }
        });

        return unsubscribe;
    }, [isConnected, realTimeService, channel.id, addTypingUser, removeTypingUser]);

    // Track scroll position for virtualized list
    const [isAtBottom, setIsAtBottom] = React.useState(true);
    const messageListRef = React.useRef<import('./VirtualizedMessageList').VirtualizedMessageListHandle>(null);

    const handleScrollPositionChange = React.useCallback((atBottom: boolean) => {
        setIsAtBottom(atBottom);
    }, []);

    // Auto-scroll to bottom when input is focused (Discord behavior)
    const handleInputFocusScroll = React.useCallback(() => {
        messageListRef.current?.scrollToBottom();
    }, []);

    // ==========================================
    // 🚨 OPTIMISTIC SEND HANDLER WITH CLIENT-SIDE ID
    // Generate UUID BEFORE calling sendMessage
    // ==========================================
    const handleOptimisticSend = React.useCallback(async (replyTo?: { id: string; author: string; content: string } | null) => {
        if (!messageInput.trim()) return;

        // 🚨 Generate client-side ID FIRST
        const clientId = generateClientId();

        // Find the full message object if replying
        const replyMessage = replyTo ? messages.find(m => m.id === replyTo.id) : null;

        // Send optimistically with pre-generated ID
        // Note: Input clearing is handled by MessageInput itself (sync, not after await)
        sendMessage(messageInput, { replyTo: replyMessage, clientId });
    }, [messageInput, messages, sendMessage]);

    // ==========================================
    // 🚨 GIF SEND HANDLER WITH CLIENT-SIDE ID
    // ==========================================
    const handleSendGif = React.useCallback((gif: { url: string; width: number; height: number; title?: string }, replyTo?: { id: string; author: string; content: string } | null) => {
        const clientId = generateClientId();
        const replyMessage = replyTo ? messages.find(m => m.id === replyTo.id) : null;

        sendMessage("", {
            type: 'gif',
            clientId,
            gif: {
                url: gif.url,
                width: gif.width,
                height: gif.height,
                title: gif.title,
            },
            replyTo: replyMessage,
        });

        // Also call parent handler if provided
        onSendGif?.(gif, replyTo);
        handleCancelReply();
    }, [sendMessage, messages, onSendGif, handleCancelReply]);

    // ==========================================
    // 🚨 STICKER SEND HANDLER WITH CLIENT-SIDE ID
    // ==========================================
    const handleSendSticker = React.useCallback((sticker: { id: string; name: string; url: string; packId: string }, replyTo?: { id: string; author: string; content: string } | null) => {
        const clientId = generateClientId();
        const replyMessage = replyTo ? messages.find(m => m.id === replyTo.id) : null;

        sendMessage("", {
            type: 'sticker',
            clientId,
            sticker: {
                id: sticker.id,
                name: sticker.name,
                url: sticker.url,
                packId: sticker.packId,
            },
            replyTo: replyMessage,
        });

        // Also call parent handler if provided
        onSendSticker?.(sticker, replyTo);
        handleCancelReply();
    }, [sendMessage, messages, onSendSticker, handleCancelReply]);

    // ==========================================
    // 🚨 PERF-001 FIX: Track Object URLs for cleanup
    // ==========================================
    const createdObjectUrlsRef = React.useRef<string[]>([]);

    // Cleanup Object URLs on unmount
    React.useEffect(() => {
        return () => {
            createdObjectUrlsRef.current.forEach(url => URL.revokeObjectURL(url));
            createdObjectUrlsRef.current = [];
        };
    }, []);

    // ==========================================
    // 🚨 FILE UPLOAD HANDLER WITH CLIENT-SIDE ID
    // ==========================================
    const handleSendWithAttachments = React.useCallback((message: string, files: AttachedFile[], replyTo?: { id: string; author: string; content: string } | null) => {
        const clientId = generateClientId();
        const replyMessage = replyTo ? messages.find(m => m.id === replyTo.id) : null;

        // Convert AttachedFiles to Attachments
        // Prefer existing preview URLs (already tracked by useDragDrop)
        const attachments = files.map((af, index) => {
            let url = af.preview;
            if (!url) {
                // Only create new Object URL if no preview exists
                url = URL.createObjectURL(af.file);
                createdObjectUrlsRef.current.push(url); // Track for cleanup
            }
            return {
                id: `${clientId}-attach-${index}`,
                name: af.name,
                url,
                type: af.type,
                size: af.file.size,
                mimeType: af.file.type,
                file: af.file, // Keep file reference for fallback URL generation
                isSpoiler: af.isSpoiler, // Pass spoiler flag for blur effect
                altText: af.altText, // Pass alt text for accessibility
            };
        });

        // Send with optimistic hook
        sendMessage(message, {
            type: 'file',
            clientId,
            attachments,
            replyTo: replyMessage,
        });

        // Also call parent handler if provided
        onSendWithAttachments?.(message, files, replyTo);
        clearFiles(true); // Skip revoking URLs - they're needed for message display
        handleCancelReply();
    }, [sendMessage, messages, onSendWithAttachments, clearFiles, handleCancelReply]);

    // === OPTIMISTIC EDIT HANDLER ===
    const handleOptimisticEdit = React.useCallback((messageId: string, newContent: string) => {
        editMessage(messageId, newContent);
        onEditMessage?.(messageId, newContent);
    }, [editMessage, onEditMessage]);

    // === OPTIMISTIC DELETE HANDLER ===
    const handleOptimisticDelete = React.useCallback((messageId: string) => {
        deleteMessage(messageId);
        onDeleteMessage?.(messageId);
    }, [deleteMessage, onDeleteMessage]);

    // === OPTIMISTIC REACTION HANDLER ===
    const handleOptimisticReaction = React.useCallback((messageId: string, emoji: string) => {
        addReaction(messageId, emoji);
        onReactMessage?.(messageId, emoji);
    }, [addReaction, onReactMessage]);

    return (
        <div
            className="flex-1 flex flex-col relative h-full"
            style={{ backgroundColor: "var(--md-sys-color-surface-container-low)" }}
            {...dragHandlers}
        >
            {/* M3 Drag & Drop Overlay */}
            {isDragging && <DragDropOverlay channelName={channel.name} />}

            {/* New Messages Indicator (for non-virtualized scroll) */}
            {!isAtBottom && unreadCount > 0 && (
                <NewMessageIndicator count={unreadCount} onScrollToBottom={scrollToBottom} />
            )}

            {/* Virtualized Message List with WelcomeMessage in Header */}
            <div className="flex-1 overflow-hidden">
                <VirtualizedMessageList
                    ref={messageListRef}
                    messages={displayMessages}
                    currentUsername={effectiveUsername}
                    firstUnreadIndex={firstUnreadIndex}
                    recentEmojis={recentEmojis}
                    highlightedMessageId={highlightedMessageId}
                    channelId={channel.id}
                    channelName={channel.name}
                    onEdit={handleOptimisticEdit}
                    onDelete={handleOptimisticDelete}
                    onReact={handleOptimisticReaction}
                    onReply={handleReply}
                    onReplyClick={handleReplyClick}
                    onScrollPositionChange={handleScrollPositionChange}
                />
            </div>

            {/* Typing Indicator - Fixed height container to prevent layout shift */}
            <div className="h-10 shrink-0 overflow-visible">
                <TypingBubble typingUsers={typingUserNames} />
            </div>

            {/* Message Input - Floating */}
            <div
                className="shrink-0 pt-2 pb-4 px-4"
                style={{
                    background: `linear-gradient(to top, var(--md-sys-color-surface-container-low) 0%, var(--md-sys-color-surface-container-low) 80%, transparent 100%)`,
                    zIndex: isDragging ? 30 : 'auto',
                }}
            >
                <MessageInput
                    channelName={channel.name}
                    value={messageInput}
                    onChange={onMessageInputChange}
                    onSend={handleOptimisticSend}
                    onSendGif={handleSendGif}
                    onSendSticker={handleSendSticker}
                    onSendWithAttachments={handleSendWithAttachments}
                    attachedFiles={attachedFiles}
                    onRemoveFile={removeFile}
                    isDragging={isDragging}
                    replyingTo={replyingTo}
                    onCancelReply={handleCancelReply}
                    onInputFocus={handleInputFocusScroll}
                />
            </div>
        </div>
    );
}

// === HOOK-BASED CHATAREA ===

import { useChatArea } from "../hooks/useChatArea";

export function ConnectedChatArea() {
    const {
        channel,
        messages,
        messageInput,
        currentUsername,
        recentEmojis,
        onMessageInputChange,
        onSendMessage,
        onSendGif,
        onSendSticker,
        onEditMessage,
        onDeleteMessage,
        onReactMessage,
    } = useChatArea();

    if (!channel) {
        return (
            <div
                className="flex-1 flex items-center justify-center"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
                Kanal seçin
            </div>
        );
    }

    return (
        <ChatArea
            channel={channel}
            messages={messages}
            messageInput={messageInput}
            currentUsername={currentUsername}
            recentEmojis={recentEmojis}
            onMessageInputChange={onMessageInputChange}
            onSendMessage={onSendMessage}
            onSendGif={onSendGif}
            onSendSticker={onSendSticker}
            onEditMessage={onEditMessage}
            onDeleteMessage={onDeleteMessage}
            onReactMessage={onReactMessage}
        />
    );
}
