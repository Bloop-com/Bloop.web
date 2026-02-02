/**
 * MoreOptionsMenu - Dropdown menu for additional message actions
 * 
 * Extracted from message-item.tsx for SRP compliance
 */

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import { m3Transitions, m3HoverTap } from "@/lib/motion";
import { Icons } from "../material-icon";
import { notify } from "@/hooks/useNotifications";
import { useChatStore } from "@/modules/chat/application";

export interface MoreOptionsMenuProps {
    isOwnMessage: boolean;
    messageId: string;
    messageContent: string;
    recentEmojis?: string[];
    channelId?: string;
    messageIndex?: number;
    totalMessageCount?: number;
    onEdit: () => void;
    onDelete: () => void;
    onReact?: (emoji: string) => void;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function MoreOptionsMenu({
    isOwnMessage,
    messageId,
    messageContent,
    recentEmojis = ["👍", "❤️", "😂"],
    channelId,
    messageIndex,
    totalMessageCount,
    onEdit,
    onDelete,
    onReact,
    open,
    onOpenChange
}: MoreOptionsMenuProps) {
    return (
        <DropdownMenu open={open} onOpenChange={onOpenChange}>
            <DropdownMenuTrigger asChild>
                <motion.button
                    className={cn(
                        "w-8 h-8 flex items-center justify-center transition-colors text-on-surface-variant hover:text-on-surface",
                        open
                            ? "bg-surface-container-highest text-on-surface"
                            : "hover:bg-surface-container-highest"
                    )}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    transition={m3Transitions.expressiveSpring}
                >
                    <Icons.MoreHoriz className="text-lg" />
                </motion.button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                className="w-56 bg-surface-container-high border-outline-variant shadow-e3"
                align="end"
                sideOffset={8}
            >
                {/* Quick Reactions in Menu */}
                <div className="flex justify-center gap-1 p-2 border-b border-outline-variant/30">
                    {recentEmojis.map((emoji, i) => (
                        <motion.button
                            key={i}
                            onClick={() => {
                                onReact?.(emoji);
                                onOpenChange(false);
                            }}
                            className="w-9 h-9 flex items-center justify-center text-xl hover:bg-surface-container-highest rounded-m transition-colors"
                            {...m3HoverTap.expressive}
                        >
                            {emoji}
                        </motion.button>
                    ))}
                    <motion.button
                        className="w-9 h-9 flex items-center justify-center hover:bg-surface-container-highest rounded-m transition-colors"
                        {...m3HoverTap.expressive}
                    >
                        <Icons.EmojiEmotions className="text-xl" />
                    </motion.button>
                </div>

                <div className="p-1">
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.AddReaction className="text-lg" />
                        <span>Tepki Ekle</span>
                        <Icons.ChevronRight className="ml-auto text-on-surface-variant" />
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.EmojiEmotions className="text-lg" />
                        <span>Tepkileri Görüntüle</span>
                    </DropdownMenuItem>
                </div>

                <DropdownMenuSeparator className="bg-outline-variant/30" />

                <div className="p-1">
                    {isOwnMessage && (
                        <DropdownMenuItem className="gap-3 cursor-pointer" onClick={onEdit}>
                            <Icons.Edit className="text-lg" />
                            <span>Mesajı Düzenle</span>
                        </DropdownMenuItem>
                    )}
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.Reply className="text-lg" />
                        <span>Yanıtla</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.Forward className="text-lg" />
                        <span>İlet</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.Forum className="text-lg" />
                        <span>Alt Başlık Oluştur</span>
                    </DropdownMenuItem>
                </div>

                <DropdownMenuSeparator className="bg-outline-variant/30" />

                <div className="p-1">
                    <DropdownMenuItem
                        className="gap-3 cursor-pointer"
                        onClick={() => {
                            navigator.clipboard.writeText(messageContent);
                            notify.copied('Metin');
                        }}
                    >
                        <Icons.ContentCopy className="text-lg" />
                        <span>Metni Kopyala</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.PushPin className="text-lg" />
                        <span>Mesajı Sabitle</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.Apps className="text-lg" />
                        <span>Uygulamalar</span>
                        <Icons.ChevronRight className="ml-auto text-on-surface-variant" />
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        className="gap-3 cursor-pointer"
                        onClick={() => {
                            if (channelId !== undefined && messageIndex !== undefined && totalMessageCount !== undefined) {
                                useChatStore.getState().markAsUnread(channelId, messageIndex, totalMessageCount);
                            }
                        }}
                    >
                        <Icons.MarkUnread className="text-lg" />
                        <span>Okunmadı Olarak İşaretle</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        className="gap-3 cursor-pointer"
                        onClick={() => {
                            const url = `${window.location.origin}${window.location.pathname}#message-${messageId}`;
                            navigator.clipboard.writeText(url);
                            notify.linkCopied();
                        }}
                    >
                        <Icons.Link className="text-lg" />
                        <span>Mesaj Bağlantısını Kopyala</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.RecordVoiceOver className="text-lg" />
                        <span>Mesajı Söylet</span>
                    </DropdownMenuItem>
                </div>

                {isOwnMessage && (
                    <>
                        <DropdownMenuSeparator className="bg-outline-variant/30" />
                        <div className="p-1">
                            <DropdownMenuItem
                                className="gap-3 cursor-pointer text-error"
                                onClick={onDelete}
                            >
                                <Icons.Delete className="text-lg" />
                                <span>Mesajı Sil</span>
                            </DropdownMenuItem>
                        </div>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
