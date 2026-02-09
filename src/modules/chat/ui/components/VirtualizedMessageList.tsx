/**
 * VirtualizedMessageList - High-performance message list using react-virtuoso
 * 
 * PHASE 8: Added defensive key generation to prevent crashes from corrupt data.
 * 
 * Features:
 * - Dynamic height messages (text, images, embeds auto-measured)
 * - "Stick to Bottom" behavior (auto-scroll when new message arrives)
 * - Scroll position preservation when reading history
 * - Bi-directional scrolling for chat apps
 * - DEFENSIVE: Fallback keys for empty/null message IDs
 */

"use client";

import * as React from "react";
import {
    Virtuoso,
    VirtuosoHandle,
    type Components,
    type StateSnapshot,
    type ScrollSeekConfiguration,
} from "react-virtuoso";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { MessageItem } from "./message-item";
import { UnreadDivider } from "./UnreadDivider";
import { WelcomeMessage } from "./WelcomeMessage";
import type { Message, ChannelId } from "@/modules/chat/domain";
import { m3Transitions } from "@/lib/motion";

// === TYPES ===

interface VirtualizedMessageListProps {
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
    /** Called when scroll position changes (for loading more) */
    onScrollPositionChange?: (isAtBottom: boolean) => void;
    /** Enable loading more messages at top */
    onLoadMore?: () => void;
    /** Whether more messages are being loaded */
    isLoadingMore?: boolean;
    /** Channel name for welcome message */
    channelName?: string;
}

// Handle type for imperative methods
export interface VirtualizedMessageListHandle {
    scrollToBottom: () => void;
    scrollToMessage: (messageId: string) => void;
}

// === SCROLL SEEK CONFIGURATION ===

// Fast scrolling placeholder for performance
const scrollSeekConfig: ScrollSeekConfiguration = {
    enter: (velocity) => Math.abs(velocity) > 800,
    exit: (velocity) => Math.abs(velocity) < 200,
};

// Placeholder shown during fast scroll
function ScrollSeekPlaceholder({ height }: { height: number }) {
    return (
        <div
            className="flex items-center gap-4 px-4 py-2 animate-pulse"
            style={{ height }}
        >
            <div className="w-10 h-10 rounded-full bg-surface-container-high" />
            <div className="flex-1 space-y-2">
                <div className="w-24 h-3 rounded bg-surface-container-high" />
                <div className="w-full h-4 rounded bg-surface-container-high" />
            </div>
        </div>
    );
}

// 🚨 FIX TYPE-001: Interface for optimistic messages with clientId
interface OptimisticMessageExtension {
    clientId?: string;
}

// Type guard for optimistic messages
function hasClientId(message: Message): message is Message & OptimisticMessageExtension {
    return 'clientId' in message && typeof (message as OptimisticMessageExtension).clientId === 'string';
}

// ==========================================
// 🚨 DEFENSIVE KEY GENERATOR
// Ensures we NEVER have empty/null keys
// Uses 'msg-' prefix to avoid collision with UI elements
// CRITICAL: Fallback must be STABLE across renders!
// ==========================================
function getMessageKey(message: Message, index: number): string {
    // Priority 1: Use message ID if valid (with prefix)
    if (message.id && typeof message.id === 'string' && message.id.trim() !== '') {
        return `msg-${message.id}`;
    }

    // Priority 2: Use clientId if available (optimistic messages)
    if (hasClientId(message) && message.clientId) {
        return `opt-${message.clientId}`;
    }

    // Priority 3: STABLE fallback using message timestamp + index
    // DO NOT use Date.now() or Math.random() as they cause unstable keys!
    const timestamp = message.timestamp ? new Date(message.timestamp).getTime() : 0;
    console.warn(`[VirtualizedMessageList] Message at index ${index} has empty ID, using fallback key`);
    return `fallback-${index}-${timestamp}`;
}

// === COMPONENT ===

const VirtualizedMessageListInner = function VirtualizedMessageListInner({
    messages,
    currentUsername,
    firstUnreadIndex,
    recentEmojis = ["👍", "❤️", "😂"],
    highlightedMessageId,
    channelId,
    channelName,
    onEdit,
    onDelete,
    onReact,
    onReply,
    onReplyClick,
    onScrollPositionChange,
    onLoadMore,
    isLoadingMore,
}: VirtualizedMessageListProps, ref: React.ForwardedRef<VirtualizedMessageListHandle>) {
    const virtuosoRef = React.useRef<VirtuosoHandle>(null);
    const [isAtBottom, setIsAtBottom] = React.useState(true);

    // Track message count for followOutput
    const messagesCountRef = React.useRef(messages.length);

    // === SCROLL TO REPLY SUPPORT ===

    const scrollToMessage = React.useCallback((messageId: string) => {
        const index = messages.findIndex((m) => m.id === messageId);
        if (index >= 0) {
            virtuosoRef.current?.scrollToIndex({
                index,
                align: "center",
                behavior: "smooth",
            });
        } else {
            // Message not found - show toast notification
            toast.error("Bu mesaj çok eski veya yüklenemedi.", {
                description: "Bağlam yüklemek için mesaj geçmişi mevcut değil.",
                duration: 3000,
            });
        }
    }, [messages]);

    // Scroll to bottom (exposed for auto-scroll on input focus)
    const scrollToBottom = React.useCallback(() => {
        virtuosoRef.current?.scrollToIndex({
            index: messages.length - 1,
            behavior: "smooth",
        });
    }, [messages.length]);

    // Expose scroll methods to parent via imperative handle
    React.useImperativeHandle(ref, () => ({
        scrollToBottom,
        scrollToMessage,
    }), [scrollToBottom, scrollToMessage]);

    // Scroll to highlighted message when it changes
    React.useEffect(() => {
        if (highlightedMessageId) {
            scrollToMessage(highlightedMessageId);
        }
    }, [highlightedMessageId, scrollToMessage]);

    // === FOLLOW OUTPUT (STICK TO BOTTOM) ===

    // When new messages arrive, only scroll if we're at bottom
    const followOutput = React.useCallback(
        (isAtBottom: boolean) => {
            const wasNewMessage = messages.length > messagesCountRef.current;
            messagesCountRef.current = messages.length;

            // If user is at bottom, smooth scroll to new message
            // If user is reading history, don't scroll
            if (isAtBottom && wasNewMessage) {
                return "smooth";
            }
            return false;
        },
        [messages.length]
    );

    // === AT BOTTOM STATE TRACKING ===

    const handleAtBottomStateChange = React.useCallback(
        (atBottom: boolean) => {
            setIsAtBottom(atBottom);
            onScrollPositionChange?.(atBottom);
        },
        [onScrollPositionChange]
    );

    // === REACHED TOP (LOAD MORE) ===

    const handleStartReached = React.useCallback(() => {
        if (!isLoadingMore) {
            onLoadMore?.();
        }
    }, [isLoadingMore, onLoadMore]);

    // === ITEM RENDERER ===

    const itemContent = React.useCallback(
        (index: number, message: Message) => {
            const isFirstInGroup =
                index === 0 || messages[index - 1].author.name !== message.author.name;
            const isOwnMessage = message.author.name === currentUsername;
            const showDivider = firstUnreadIndex !== null && index === firstUnreadIndex;
            const isHighlighted = highlightedMessageId === message.id;

            // Generate unique ID for DOM element
            const messageKey = getMessageKey(message, index);

            return (
                <div className="py-1">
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
                        totalMessageCount={messages.length}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        onReact={onReact}
                        onReply={onReply}
                        onReplyClick={onReplyClick}
                    />
                </div>
            );
        },
        [
            messages,
            currentUsername,
            firstUnreadIndex,
            highlightedMessageId,
            recentEmojis,
            channelId,
            onEdit,
            onDelete,
            onReact,
            onReply,
            onReplyClick,
        ]
    );

    // === HEADER (WELCOME MESSAGE + LOADING INDICATOR) ===

    const Header = React.useMemo(() => {
        return (
            <div className="flex flex-col items-center">
                {/* Welcome Message - always visible at top, centered */}
                {channelName && (
                    <div className="w-full px-4 pt-4 pb-6">
                        <WelcomeMessage channelName={channelName} />
                    </div>
                )}

                {/* Loading indicator - only when loading more messages */}
                {isLoadingMore && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={m3Transitions.standard}
                        className="flex items-center justify-center py-4"
                    >
                        <div className="flex items-center gap-2 text-on-surface-variant text-sm">
                            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                            <span>Daha fazla mesaj yükleniyor...</span>
                        </div>
                    </motion.div>
                )}
            </div>
        );
    }, [isLoadingMore, channelName]);

    // === FOOTER (SCROLL TO BOTTOM BUTTON) ===

    const Footer = React.useMemo(() => {
        if (isAtBottom) return null;
        return (
            <motion.div
                key="scroll-to-bottom-button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={m3Transitions.expressiveSpring}
                className="sticky bottom-4 flex justify-center pointer-events-none"
            >
                <button
                    onClick={() =>
                        virtuosoRef.current?.scrollToIndex({
                            index: messages.length - 1,
                            behavior: "smooth",
                        })
                    }
                    className="pointer-events-auto px-4 py-2 bg-primary text-on-primary rounded-full shadow-e2 
                     hover:shadow-e3 transition-shadow flex items-center gap-2 text-sm font-medium"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-4 h-4"
                    >
                        <path
                            fillRule="evenodd"
                            d="M10 3a.75.75 0 01.75.75v10.638l3.96-4.158a.75.75 0 111.08 1.04l-5.25 5.5a.75.75 0 01-1.08 0l-5.25-5.5a.75.75 0 111.08-1.04l3.96 4.158V3.75A.75.75 0 0110 3z"
                            clipRule="evenodd"
                        />
                    </svg>
                    Yeni mesajlar
                </button>
            </motion.div>
        );
    }, [isAtBottom, messages.length]);

    // === EMPTY STATE ===

    if (messages.length === 0) {
        return (
            <div className="flex-1 flex items-center justify-center text-on-surface-variant">
                <p>Henüz mesaj yok. İlk mesajı gönder!</p>
            </div>
        );
    }

    // === RENDER ===

    return (
        <AnimatePresence>
            <Virtuoso
                key="virtualized-message-list"
                ref={virtuosoRef}
                data={messages}
                itemContent={itemContent}

                // 🚨 PHASE 9: Explicit defensive key computation
                computeItemKey={(index, message) => getMessageKey(message, index)}

                // Chat UX behavior
                followOutput={followOutput}
                initialTopMostItemIndex={messages.length - 1}
                alignToBottom

                // Callbacks
                atBottomStateChange={handleAtBottomStateChange}
                startReached={handleStartReached}

                // Performance optimizations
                overscan={200}
                scrollSeekConfiguration={scrollSeekConfig}

                // Custom components
                components={{
                    Header: () => Header,
                    // ScrollSeekPlaceholder as a component
                    ScrollSeekPlaceholder: ({ height }) => (
                        <ScrollSeekPlaceholder height={height} />
                    ),
                }}

                // Accessibility
                role="log"
                aria-label="Mesaj listesi"
                aria-live="polite"

                // Styling
                className="flex-1 scroll-smooth"
                style={{ height: "100%" }}
            />

            {/* Floating scroll-to-bottom button */}
            <AnimatePresence key="footer-presence">{Footer}</AnimatePresence>
        </AnimatePresence>
    );
}

// Wrap with forwardRef then memo for optimal performance
export const VirtualizedMessageList = React.memo(
    React.forwardRef<VirtualizedMessageListHandle, VirtualizedMessageListProps>(VirtualizedMessageListInner)
);

// === EXPORTS ===

export type { VirtualizedMessageListProps };
