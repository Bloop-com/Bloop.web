/**
 * MessageList - Renders animated message list with unread dividers
 * 
 * Single Responsibility: Message list rendering and grouping
 * Open/Closed: Can add new message types without modification
 */

"use client";

import * as React from "react";
import { AnimatePresence } from "framer-motion";
import { MessageItem } from "./message-item";
import { UnreadDivider } from "./UnreadDivider";
import type { Message, ChannelId } from "@/modules/chat/domain";

interface MessageListProps {
    /** Array of messages to display */
    messages: Message[];
    /** Current user's username for "own message" styling */
    currentUsername: string;
    /** Index of first unread message (null if none) */
    firstUnreadIndex: number | null;
    /** Recently used emojis for reaction picker */
    recentEmojis?: string[];
    /** ID of message to highlight (for scroll-to-reply) */
    highlightedMessageId?: string | null;
    /** Channel ID for mark as unread functionality */
    channelId?: ChannelId;
    /** Callback to edit a message */
    onEdit?: (messageId: string, newContent: string) => void;
    /** Callback to delete a message */
    onDelete?: (messageId: string) => void;
    /** Callback to react to a message */
    onReact?: (messageId: string, emoji: string) => void;
    /** Callback to reply to a message */
    onReply?: (message: Message) => void;
    /** Callback when clicking on reply preview */
    onReplyClick?: (messageId: string) => void;
}

export function MessageList({
    messages,
    currentUsername,
    firstUnreadIndex,
    recentEmojis,
    highlightedMessageId,
    channelId,
    onEdit,
    onDelete,
    onReact,
    onReply,
    onReplyClick,
}: MessageListProps) {
    const totalMessageCount = messages.length;

    return (
        <AnimatePresence mode="popLayout">
            {messages.map((message, index) => {
                const isFirstInGroup = index === 0 ||
                    messages[index - 1].author.name !== message.author.name;
                const isOwnMessage = message.author.name === currentUsername;
                const showDivider = firstUnreadIndex !== null && index === firstUnreadIndex;
                const isHighlighted = highlightedMessageId === message.id;

                return (
                    <React.Fragment key={message.id}>
                        <UnreadDivider visible={showDivider} />
                        <MessageItem
                            id={`message-${message.id}`}
                            message={message}
                            isFirstInGroup={isFirstInGroup}
                            isOwnMessage={isOwnMessage}
                            isHighlighted={isHighlighted}
                            recentEmojis={recentEmojis}
                            messageIndex={index}
                            channelId={channelId}
                            totalMessageCount={totalMessageCount}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            onReact={onReact}
                            onReply={onReply}
                            onReplyClick={onReplyClick}
                        />
                    </React.Fragment>
                );
            })}
        </AnimatePresence>
    );
}

