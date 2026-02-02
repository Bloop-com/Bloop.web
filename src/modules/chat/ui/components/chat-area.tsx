/**
 * ChatArea - Main chat area component
 * Displays messages, input, and channel header
 * 
 * Design: Material Design 3 Expressive with motion tokens
 */

"use client";

import * as React from "react";
import { ScrollArea } from "@/components/ui";
import { MessageInput, type AttachedFile } from "./message-input";
import { WelcomeMessage } from "./WelcomeMessage";
import { MessageList } from "./MessageList";
import { NewMessageIndicator } from "./NewMessageIndicator";
import { useScrollBehavior } from "../hooks/useScrollBehavior";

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
        scrollContainerRef,
        messagesEndRef,
        unreadCount,
        firstUnreadIndex,
        scrollToBottom,
    } = useScrollBehavior(channel.id, messages.length);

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

    const handleSendWithAttachments = React.useCallback((message: string, files: AttachedFile[], replyTo?: { id: string; author: string; content: string } | null) => {
        onSendWithAttachments?.(message, files, replyTo);
        clearFiles();
    }, [onSendWithAttachments, clearFiles]);

    return (
        <div
            className="flex-1 flex flex-col relative"
            style={{ backgroundColor: "var(--md-sys-color-surface-container-low)" }}
            {...dragHandlers}
        >
            {/* M3 Drag & Drop Overlay */}
            {isDragging && <DragDropOverlay channelName={channel.name} />}

            {/* New Messages Indicator */}
            <NewMessageIndicator count={unreadCount} onScrollToBottom={scrollToBottom} />

            {/* Messages */}
            <ScrollArea className="flex-1" ref={scrollContainerRef}>
                <div className="py-4 pb-24">
                    <WelcomeMessage channelName={channel.name} />
                    <MessageList
                        messages={messages}
                        currentUsername={currentUsername}
                        firstUnreadIndex={firstUnreadIndex}
                        recentEmojis={recentEmojis}
                        highlightedMessageId={highlightedMessageId}
                        channelId={channel.id}
                        onEdit={onEditMessage}
                        onDelete={onDeleteMessage}
                        onReact={onReactMessage}
                        onReply={handleReply}
                        onReplyClick={handleReplyClick}
                    />
                    <div ref={messagesEndRef} />
                </div>
            </ScrollArea>

            {/* Message Input - Floating */}
            <div
                className="absolute bottom-0 left-0 right-0 pt-8"
                style={{
                    background: `linear-gradient(to top, var(--md-sys-color-surface-container-low) 0%, var(--md-sys-color-surface-container-low) 60%, transparent 100%)`,
                    zIndex: isDragging ? 30 : 'auto',
                }}
            >
                <MessageInput
                    channelName={channel.name}
                    value={messageInput}
                    onChange={onMessageInputChange}
                    onSend={onSendMessage}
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
