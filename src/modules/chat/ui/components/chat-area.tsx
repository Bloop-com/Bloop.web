/**
 * ChatArea - Main chat area component
 * 
 * PHASE 3: Now with React 19 Optimistic UI for instant message sending.
 * 
 * Features:
 * - VirtualizedMessageList for performance
 * - Real-time WebSocket sync
 * - Optimistic message sending (WhatsApp/Discord feel)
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

// Optimistic messages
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

    // Optimistic messages - React 19 pattern
    const { optimisticMessages, sendMessage, isSending } = useOptimisticMessages({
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

    const handleScrollPositionChange = React.useCallback((atBottom: boolean) => {
        setIsAtBottom(atBottom);
    }, []);

    // === OPTIMISTIC SEND HANDLER ===
    const handleOptimisticSend = React.useCallback(async (replyTo?: { id: string; author: string; content: string } | null) => {
        if (!messageInput.trim()) return;

        // Find the full message object if replying
        const replyMessage = replyTo ? messages.find(m => m.id === replyTo.id) : null;

        // Send optimistically
        await sendMessage(messageInput, replyMessage);

        // Clear input immediately (optimistic UX)
        onMessageInputChange("");
        handleCancelReply();
    }, [messageInput, messages, sendMessage, onMessageInputChange, handleCancelReply]);

    // Handle send with attachments
    const handleSendWithAttachments = React.useCallback((message: string, files: AttachedFile[], replyTo?: { id: string; author: string; content: string } | null) => {
        onSendWithAttachments?.(message, files, replyTo);
        clearFiles();
    }, [onSendWithAttachments, clearFiles]);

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

            {/* Welcome Message - Shows at top */}
            <div className="px-4 pt-4 shrink-0">
                <WelcomeMessage channelName={channel.name} />
            </div>

            {/* Virtualized Message List */}
            <div className="flex-1 overflow-hidden">
                <VirtualizedMessageList
                    messages={displayMessages}
                    currentUsername={effectiveUsername}
                    firstUnreadIndex={firstUnreadIndex}
                    recentEmojis={recentEmojis}
                    highlightedMessageId={highlightedMessageId}
                    channelId={channel.id}
                    onEdit={onEditMessage}
                    onDelete={onDeleteMessage}
                    onReact={onReactMessage}
                    onReply={handleReply}
                    onReplyClick={handleReplyClick}
                    onScrollPositionChange={handleScrollPositionChange}
                />
            </div>

            {/* Typing Indicator - Above input, below messages */}
            <TypingBubble typingUsers={typingUserNames} className="shrink-0" />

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
                    onSendGif={onSendGif}
                    onSendSticker={onSendSticker}
                    onSendWithAttachments={handleSendWithAttachments}
                    attachedFiles={attachedFiles}
                    onRemoveFile={removeFile}
                    isDragging={isDragging}
                    replyingTo={replyingTo}
                    onCancelReply={handleCancelReply}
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
