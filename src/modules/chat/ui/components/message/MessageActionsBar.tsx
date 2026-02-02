/**
 * MessageActionsBar - Floating action bar for message interactions
 * 
 * Extracted from message-item.tsx for SRP compliance
 */

"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { notify } from "@/hooks/useNotifications";
import { Icons } from "../material-icon";
import { ActionButton } from "./ActionButton";
import { EmojiPickerButton } from "./EmojiPickerButton";
import { MoreOptionsMenu } from "./MoreOptionsMenu";

export interface MessageActionsBarProps {
    isOwnMessage: boolean;
    isVisible: boolean;
    messageId: string;
    messageContent: string;
    recentEmojis?: string[];
    channelId?: string;
    messageIndex?: number;
    totalMessageCount?: number;
    onEdit: () => void;
    onDelete: () => void;
    onReply?: () => void;
    onReact?: (emoji: string) => void;
    showEmojiPicker: boolean;
    setShowEmojiPicker: (show: boolean) => void;
    showMoreMenu: boolean;
    setShowMoreMenu: (show: boolean) => void;
}

export function MessageActionsBar({
    isOwnMessage,
    isVisible,
    messageId,
    messageContent,
    recentEmojis = ["👍", "❤️", "😂"],
    channelId,
    messageIndex,
    totalMessageCount,
    onEdit,
    onDelete,
    onReply,
    onReact,
    showEmojiPicker,
    setShowEmojiPicker,
    showMoreMenu,
    setShowMoreMenu
}: MessageActionsBarProps) {
    return (
        <div
            className={cn(
                "absolute -top-4 right-4 z-20 transition-all duration-150",
                isVisible ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-1"
            )}
        >
            <div className="flex bg-surface-container-high rounded-lg shadow-e2 border border-outline-variant/30 overflow-hidden">
                {/* Recent Reactions */}
                {recentEmojis.map((emoji, i) => (
                    <ActionButton key={i} onClick={() => onReact?.(emoji)}>
                        {emoji}
                    </ActionButton>
                ))}

                {/* Emoji Picker */}
                <EmojiPickerButton
                    open={showEmojiPicker}
                    onOpenChange={setShowEmojiPicker}
                    onSelect={(emoji) => onReact?.(emoji)}
                />

                {/* Edit Button (only for own messages) */}
                {isOwnMessage && (
                    <ActionButton onClick={onEdit} title="Mesajı Düzenle">
                        <Icons.Edit className="text-lg" />
                    </ActionButton>
                )}

                {/* Copy Text Button (for all messages) */}
                <ActionButton
                    onClick={() => {
                        navigator.clipboard.writeText(messageContent);
                        notify.copied('Metin');
                    }}
                    title="Metni Kopyala"
                >
                    <Icons.ContentCopy className="text-lg" />
                </ActionButton>

                {/* Delete Button (only for own messages) */}
                {isOwnMessage && (
                    <ActionButton onClick={onDelete} title="Mesajı Sil">
                        <Icons.Delete className="text-lg text-error" />
                    </ActionButton>
                )}

                {/* Reply Button */}
                <ActionButton onClick={onReply} title="Yanıtla">
                    <Icons.Reply className="text-lg" />
                </ActionButton>

                {/* Forward Button */}
                <ActionButton onClick={() => console.log("Forward")} title="İlet">
                    <Icons.Forward className="text-lg" />
                </ActionButton>

                {/* More Options */}
                <MoreOptionsMenu
                    isOwnMessage={isOwnMessage}
                    messageId={messageId}
                    messageContent={messageContent}
                    recentEmojis={recentEmojis}
                    channelId={channelId}
                    messageIndex={messageIndex}
                    totalMessageCount={totalMessageCount}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onReact={onReact}
                    open={showMoreMenu}
                    onOpenChange={setShowMoreMenu}
                />
            </div>
        </div>
    );
}
