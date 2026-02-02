/**
 * MessageReactions - Displays reaction buttons on messages
 * 
 * Extracted from message-item.tsx for SRP compliance
 */

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import { m3Transitions, m3HoverTap } from "@/lib/motion";
import { Icons } from "../material-icon";

export interface ReactionData {
    emoji: string;
    count: number;
    reactedByMe?: boolean;
    users?: string[];
}

export interface MessageReactionsProps {
    reactions: ReactionData[];
    onReact?: (emoji: string) => void;
}

export function MessageReactions({ reactions, onReact }: MessageReactionsProps) {
    return (
        <motion.div
            className="flex flex-wrap gap-1 mt-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={m3Transitions.emphasizedDecelerate}
        >
            <TooltipProvider delayDuration={300}>
                {reactions.map((reaction, i) => {
                    const tooltipText = reaction.users && reaction.users.length > 0
                        ? `${reaction.users.join(" ve ")} ${reaction.emoji} ile tepki verdi`
                        : `${reaction.emoji} ile tepki verildi`;

                    return (
                        <Tooltip key={i}>
                            <TooltipTrigger asChild>
                                <motion.button
                                    onClick={() => onReact?.(reaction.emoji)}
                                    className={cn(
                                        "flex items-center gap-1 px-2 py-0.5 rounded-full border transition-colors",
                                        reaction.reactedByMe
                                            ? "bg-primary/20 border-primary/50 text-primary"
                                            : "bg-surface-container hover:bg-surface-container-high border-outline-variant/50"
                                    )}
                                    {...m3HoverTap.bouncy}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ ...m3Transitions.expressiveSpring, delay: i * 0.03 }}
                                >
                                    <span>{reaction.emoji}</span>
                                    <span className={cn(
                                        "text-xs",
                                        reaction.reactedByMe ? "text-primary" : "text-on-surface-variant"
                                    )}>{reaction.count}</span>
                                </motion.button>
                            </TooltipTrigger>
                            <TooltipContent
                                side="top"
                                className="bg-surface-container-highest text-on-surface border-outline-variant/50 shadow-e2"
                            >
                                <div className="flex items-center gap-2">
                                    <span className="text-xl">{reaction.emoji}</span>
                                    <span className="text-sm">{tooltipText}</span>
                                </div>
                            </TooltipContent>
                        </Tooltip>
                    );
                })}
            </TooltipProvider>
            <motion.button
                className="w-7 h-7 rounded-full bg-surface-container hover:bg-surface-container-high border border-outline-variant/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                {...m3HoverTap.expressive}
            >
                <Icons.EmojiEmotions className="text-sm text-on-surface-variant" />
            </motion.button>
        </motion.div>
    );
}
