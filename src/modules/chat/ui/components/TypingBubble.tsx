/**
 * TypingBubble - Material Design 3 Animated Typing Indicator
 * 
 * Features:
 * - M3 motion tokens for expressive spring animation
 * - Animated bouncing dots with staggered delay
 * - Shows who is currently typing
 * - Graceful enter/exit transitions
 */

"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { m3Transitions } from "@/lib/motion";

// === TYPES ===

interface TypingBubbleProps {
    /** Array of user names currently typing */
    typingUsers: string[];
    /** Maximum users to show before truncating */
    maxVisible?: number;
    /** Custom className for positioning */
    className?: string;
}

// === ANIMATION VARIANTS ===

// Container animation with M3 emphasized motion
const containerVariants = {
    hidden: {
        opacity: 0,
        y: 8,
        scale: 0.95,
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: m3Transitions.expressiveSpring,
    },
    exit: {
        opacity: 0,
        y: 4,
        scale: 0.98,
        transition: { duration: 0.15 },
    },
};

// Bouncing dot animation
const dotVariants = {
    initial: { y: 0 },
    animate: {
        y: [-2, 2, -2],
        transition: {
            duration: 0.6,
            repeat: Infinity,
            ease: [0.4, 0, 0.6, 1] as const, // easeInOut as cubic-bezier
        },
    },
};

// === COMPONENT ===

export const TypingBubble = React.memo(function TypingBubble({
    typingUsers,
    maxVisible = 3,
    className = "",
}: TypingBubbleProps) {
    // Format typing text
    const typingText = React.useMemo(() => {
        if (typingUsers.length === 0) return "";

        if (typingUsers.length === 1) {
            return `${typingUsers[0]} yazıyor`;
        }

        if (typingUsers.length === 2) {
            return `${typingUsers[0]} ve ${typingUsers[1]} yazıyor`;
        }

        if (typingUsers.length <= maxVisible) {
            const last = typingUsers[typingUsers.length - 1];
            const rest = typingUsers.slice(0, -1).join(", ");
            return `${rest} ve ${last} yazıyor`;
        }

        const visible = typingUsers.slice(0, maxVisible - 1).join(", ");
        const remaining = typingUsers.length - maxVisible + 1;
        return `${visible} ve ${remaining} kişi daha yazıyor`;
    }, [typingUsers, maxVisible]);

    return (
        <AnimatePresence>
            {typingUsers.length > 0 && (
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className={`flex items-center gap-2 px-4 py-2 ${className}`}
                >
                    {/* Animated Dots */}
                    <div className="flex items-center gap-0.5">
                        {[0, 1, 2].map((i) => (
                            <motion.span
                                key={i}
                                variants={dotVariants}
                                initial="initial"
                                animate="animate"
                                style={{ animationDelay: `${i * 0.15}s` }}
                                className="w-1.5 h-1.5 rounded-full bg-primary"
                                custom={i}
                            />
                        ))}
                    </div>

                    {/* Typing Text */}
                    <span
                        className="text-sm text-on-surface-variant"
                        style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                    >
                        {typingText}
                    </span>
                </motion.div>
            )}
        </AnimatePresence>
    );
});

// === HOOK: useTypingUsers ===

/**
 * Hook to manage typing users state with auto-cleanup.
 * Users automatically stop typing after timeout.
 */
export function useTypingUsers(timeoutMs = 3000) {
    const [typingUsers, setTypingUsers] = React.useState<Map<string, NodeJS.Timeout>>(new Map());

    const addTypingUser = React.useCallback((userId: string, userName: string) => {
        setTypingUsers((prev) => {
            const next = new Map(prev);

            // Clear existing timeout for this user
            const existing = next.get(userId);
            if (existing) {
                clearTimeout(existing);
            }

            // Set new timeout
            const timeout = setTimeout(() => {
                setTypingUsers((p) => {
                    const n = new Map(p);
                    n.delete(userId);
                    return n;
                });
            }, timeoutMs);

            next.set(userId, timeout);
            return next;
        });
    }, [timeoutMs]);

    const removeTypingUser = React.useCallback((userId: string) => {
        setTypingUsers((prev) => {
            const next = new Map(prev);
            const existing = next.get(userId);
            if (existing) {
                clearTimeout(existing);
            }
            next.delete(userId);
            return next;
        });
    }, []);

    const typingUserNames = React.useMemo(() => Array.from(typingUsers.keys()), [typingUsers]);

    // Cleanup on unmount
    React.useEffect(() => {
        return () => {
            typingUsers.forEach((timeout) => clearTimeout(timeout));
        };
    }, [typingUsers]);

    return {
        typingUserNames,
        addTypingUser,
        removeTypingUser,
    };
}

export type { TypingBubbleProps };
