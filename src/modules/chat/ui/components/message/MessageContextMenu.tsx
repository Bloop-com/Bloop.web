/**
 * MessageContextMenu - Right-click context menu for messages
 * 
 * Provides quick reactions, edit, reply, forward, copy, pin, and delete options
 * Shared logic with MoreOptionsMenu for DRY compliance
 */

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuSeparator,
} from "@/components/ui";
import { m3HoverTap } from "@/lib/motion";
import { Icons } from "../material-icon";
import { notify } from "@/hooks/useNotifications";
import { useChatStore } from "@/modules/chat/application";
import type { ChannelId } from "@/modules/chat/domain";

interface MessageContextMenuProps {
    messageId: string;
    messageContent: string;
    isOwnMessage: boolean;
    recentEmojis: string[];
    channelId?: ChannelId;
    messageIndex?: number;
    totalMessageCount?: number;
    onEdit: () => void;
    onDelete: () => void;
    onReply: () => void;
    onReact: (emoji: string) => void;
}

export function MessageContextMenu({
    messageId,
    messageContent,
    isOwnMessage,
    recentEmojis,
    channelId,
    messageIndex,
    totalMessageCount,
    onEdit,
    onDelete,
    onReply,
    onReact,
}: MessageContextMenuProps) {
    const handleCopyText = React.useCallback(() => {
        navigator.clipboard.writeText(messageContent);
        notify.copied('Metin');
    }, [messageContent]);

    const handleCopyLink = React.useCallback(() => {
        const url = `${window.location.origin}${window.location.pathname}#message-${messageId}`;
        navigator.clipboard.writeText(url);
        notify.linkCopied();
    }, [messageId]);

    const handleMarkUnread = React.useCallback(() => {
        if (channelId !== undefined && messageIndex !== undefined && totalMessageCount !== undefined) {
            useChatStore.getState().markAsUnread(channelId, messageIndex, totalMessageCount);
        }
    }, [channelId, messageIndex, totalMessageCount]);

    return (
        <ContextMenuContent className="w-56 bg-surface-container-high border-outline-variant shadow-e3">
            {/* Quick Reactions */}
            <div className="flex justify-center gap-1 p-2 border-b border-outline-variant/30">
                {recentEmojis.map((emoji, i) => (
                    <motion.button
                        key={i}
                        onClick={() => onReact(emoji)}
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
                <ContextMenuItem className="gap-3 cursor-pointer">
                    <Icons.AddReaction className="text-lg" />
                    <span>Tepki Ekle</span>
                    <Icons.ChevronRight className="ml-auto text-on-surface-variant" />
                </ContextMenuItem>
                <ContextMenuItem className="gap-3 cursor-pointer">
                    <Icons.EmojiEmotions className="text-lg" />
                    <span>Tepkileri Görüntüle</span>
                </ContextMenuItem>
            </div>

            <ContextMenuSeparator className="bg-outline-variant/30" />

            <div className="p-1">
                {isOwnMessage && (
                    <ContextMenuItem className="gap-3 cursor-pointer" onClick={onEdit}>
                        <Icons.Edit className="text-lg" />
                        <span>Mesajı Düzenle</span>
                    </ContextMenuItem>
                )}
                <ContextMenuItem className="gap-3 cursor-pointer" onClick={onReply}>
                    <Icons.Reply className="text-lg" />
                    <span>Yanıtla</span>
                </ContextMenuItem>
                <ContextMenuItem className="gap-3 cursor-pointer">
                    <Icons.Forward className="text-lg" />
                    <span>İlet</span>
                </ContextMenuItem>
                <ContextMenuItem className="gap-3 cursor-pointer">
                    <Icons.Forum className="text-lg" />
                    <span>Alt Başlık Oluştur</span>
                </ContextMenuItem>
            </div>

            <ContextMenuSeparator className="bg-outline-variant/30" />

            <div className="p-1">
                <ContextMenuItem className="gap-3 cursor-pointer" onClick={handleCopyText}>
                    <Icons.ContentCopy className="text-lg" />
                    <span>Metni Kopyala</span>
                </ContextMenuItem>
                <ContextMenuItem className="gap-3 cursor-pointer">
                    <Icons.PushPin className="text-lg" />
                    <span>Mesajı Sabitle</span>
                </ContextMenuItem>
                <ContextMenuItem className="gap-3 cursor-pointer">
                    <Icons.Apps className="text-lg" />
                    <span>Uygulamalar</span>
                    <Icons.ChevronRight className="ml-auto text-on-surface-variant" />
                </ContextMenuItem>
                <ContextMenuItem className="gap-3 cursor-pointer" onClick={handleMarkUnread}>
                    <Icons.MarkUnread className="text-lg" />
                    <span>Okunmadı Olarak İşaretle</span>
                </ContextMenuItem>
                <ContextMenuItem className="gap-3 cursor-pointer" onClick={handleCopyLink}>
                    <Icons.Link className="text-lg" />
                    <span>Mesaj Bağlantısını Kopyala</span>
                </ContextMenuItem>
                <ContextMenuItem className="gap-3 cursor-pointer">
                    <Icons.RecordVoiceOver className="text-lg" />
                    <span>Mesajı Söylet</span>
                </ContextMenuItem>
            </div>

            {isOwnMessage && (
                <>
                    <ContextMenuSeparator className="bg-outline-variant/30" />
                    <div className="p-1">
                        <ContextMenuItem className="gap-3 cursor-pointer text-error" onClick={onDelete}>
                            <Icons.Delete className="text-lg" />
                            <span>Mesajı Sil</span>
                        </ContextMenuItem>
                    </div>
                </>
            )}
        </ContextMenuContent>
    );
}
