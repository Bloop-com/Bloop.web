/**
 * useReplyState - Reply state management hook
 */

"use client";

import * as React from "react";
import type { Message } from "@/modules/chat/domain";
import type { ReplyTo } from "./types";

export function useReplyState() {
    const [replyingTo, setReplyingTo] = React.useState<ReplyTo | null>(null);
    const [highlightedMessageId, setHighlightedMessageId] = React.useState<string | null>(null);

    // Helper to determine message type
    const getMessageType = React.useCallback((message: Message): 'text' | 'gif' | 'sticker' | 'image' | 'video' | 'audio' | 'document' => {
        if (message.gif) return 'gif';
        if (message.sticker) return 'sticker';
        if (message.attachments && message.attachments.length > 0) {
            return message.attachments[0].type;
        }
        return 'text';
    }, []);

    const handleReply = React.useCallback((message: Message) => {
        setReplyingTo({
            id: message.id,
            author: message.author.name,
            content: message.content,
            type: getMessageType(message),
        });
    }, [getMessageType]);

    const handleCancelReply = React.useCallback(() => {
        setReplyingTo(null);
    }, []);

    // Handle click on reply preview to scroll to original message
    const handleReplyClick = React.useCallback((messageId: string) => {
        const messageElement = document.getElementById(`message-${messageId}`);
        if (messageElement) {
            messageElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setHighlightedMessageId(messageId);
            // Clear highlight after animation
            setTimeout(() => setHighlightedMessageId(null), 2000);
        }
    }, []);

    // Handle URL hash for message deep linking
    React.useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash;
            if (hash.startsWith('#message-')) {
                const messageId = hash.replace('#message-', '');
                // Small delay to ensure DOM is ready
                setTimeout(() => {
                    const messageElement = document.getElementById(`message-${messageId}`);
                    if (messageElement) {
                        messageElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        setHighlightedMessageId(messageId);
                        setTimeout(() => setHighlightedMessageId(null), 2000);
                    }
                }, 500);
            }
        };

        // Check on initial load
        handleHashChange();

        // Listen for hash changes
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    return {
        replyingTo,
        highlightedMessageId,
        handleReply,
        handleCancelReply,
        handleReplyClick,
    };
}
