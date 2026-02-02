/**
 * useScrollBehavior - Hook for managing scroll and unread message state
 * 
 * Single Responsibility: Handles all scroll-related logic including:
 * - Scroll position tracking
 * - Unread message counting (via Zustand store)
 * - Auto-scroll behavior
 * - First unread index tracking
 * 
 * DDD Alignment: Uses application layer store for state persistence
 */

"use client";

import * as React from "react";
import { useChatStore } from "@/modules/chat/application";
import type { ChannelId } from "@/modules/chat/domain/entity";

interface ScrollBehaviorOptions {
    /** Threshold in pixels from bottom to consider "at bottom" */
    threshold?: number;
}

interface ScrollBehaviorReturn {
    /** Ref to attach to scroll container */
    scrollContainerRef: React.RefObject<HTMLDivElement | null>;
    /** Ref to attach to messages end anchor */
    messagesEndRef: React.RefObject<HTMLDivElement | null>;
    /** Whether user is at bottom of scroll */
    isAtBottom: boolean;
    /** Number of unread messages */
    unreadCount: number;
    /** Index of first unread message (null if none) */
    firstUnreadIndex: number | null;
    /** Scroll to bottom and clear unread state */
    scrollToBottom: () => void;
}

export function useScrollBehavior(
    channelId: ChannelId | null,
    messageCount: number,
    options: ScrollBehaviorOptions = {}
): ScrollBehaviorReturn {
    const { threshold = 100 } = options;

    // Refs
    const scrollContainerRef = React.useRef<HTMLDivElement>(null);
    const messagesEndRef = React.useRef<HTMLDivElement>(null);
    const prevMessageCount = React.useRef(messageCount);

    // Local scroll position state
    const [isAtBottom, setIsAtBottom] = React.useState(true);

    // Store state and actions
    const unreadCount = useChatStore((state) =>
        channelId ? state.unreadCounts[channelId] || 0 : 0
    );
    const firstUnreadIndex = useChatStore((state) =>
        channelId ? state.firstUnreadIndices[channelId] ?? null : null
    );
    const incrementUnreadCount = useChatStore((state) => state.incrementUnreadCount);
    const setFirstUnreadIndex = useChatStore((state) => state.setFirstUnreadIndex);
    const markChannelAsRead = useChatStore((state) => state.markChannelAsRead);

    // Check scroll position
    const checkIfAtBottom = React.useCallback(() => {
        if (scrollContainerRef.current) {
            const viewport = scrollContainerRef.current.querySelector('[data-radix-scroll-area-viewport]');
            if (viewport) {
                const { scrollTop, scrollHeight, clientHeight } = viewport;
                const atBottom = scrollHeight - scrollTop - clientHeight < threshold;
                setIsAtBottom(atBottom);

                // Clear unread count when user scrolls to bottom
                if (atBottom && channelId) {
                    markChannelAsRead(channelId);
                }
            }
        }
    }, [threshold, channelId, markChannelAsRead]);

    // Monitor scroll events
    React.useEffect(() => {
        const viewport = scrollContainerRef.current?.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.addEventListener('scroll', checkIfAtBottom);
            return () => viewport.removeEventListener('scroll', checkIfAtBottom);
        }
    }, [checkIfAtBottom]);

    // Scroll to bottom on initial mount or channel change
    React.useEffect(() => {
        // Small delay to ensure DOM is ready
        const timeoutId = setTimeout(() => {
            const viewport = scrollContainerRef.current?.querySelector('[data-radix-scroll-area-viewport]');
            if (viewport) {
                viewport.scrollTop = viewport.scrollHeight;
                setIsAtBottom(true);
            }
        }, 100);

        return () => clearTimeout(timeoutId);
    }, [channelId]);

    // Handle new messages
    React.useEffect(() => {
        const newMessageDelta = messageCount - prevMessageCount.current;

        if (newMessageDelta > 0 && channelId) {
            if (isAtBottom) {
                // User is at bottom, auto-scroll with delay for DOM update
                setTimeout(() => {
                    const viewport = scrollContainerRef.current?.querySelector('[data-radix-scroll-area-viewport]');
                    if (viewport) {
                        viewport.scrollTop = viewport.scrollHeight;
                    }
                }, 50);
            } else {
                // User is reading old messages, show unread indicator
                if (firstUnreadIndex === null) {
                    setFirstUnreadIndex(channelId, prevMessageCount.current);
                }
                incrementUnreadCount(channelId, newMessageDelta);
            }
        }

        prevMessageCount.current = messageCount;
    }, [messageCount, isAtBottom, channelId, firstUnreadIndex, incrementUnreadCount, setFirstUnreadIndex]);

    // Scroll to bottom handler
    const scrollToBottom = React.useCallback(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        if (channelId) {
            markChannelAsRead(channelId);
        }
    }, [channelId, markChannelAsRead]);

    return {
        scrollContainerRef,
        messagesEndRef,
        isAtBottom,
        unreadCount,
        firstUnreadIndex,
        scrollToBottom,
    };
}
