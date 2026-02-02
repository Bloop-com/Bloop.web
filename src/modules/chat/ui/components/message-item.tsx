/**
 * MessageItem - Main message component
 * 
 * Renders a single message with avatar, content, media, reactions, and actions.
 * Uses extracted sub-components for SRP compliance.
 */

"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Avatar,
    AvatarFallback,
    ContextMenu,
    ContextMenuTrigger,
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import {
    m3Transitions,
    slideLeftExitVariants,
    primaryFlashAnimation,
    M3_DURATION,
    M3_EASING
} from "@/lib/motion";
import { notify } from "@/hooks/useNotifications";
import type { Message as MessageType, ChannelId } from "@/modules/chat/domain";

// Extracted hooks and components
import { useMessageEdit } from "../hooks/useMessageEdit";
import {
    EditMode,
    MessageReactions,
    MessageActionsBar,
    ReplyPreview,
    MessageMedia,
    MessageContextMenu,
} from "./message";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

interface MessageItemProps {
    id?: string;
    message: MessageType;
    isFirstInGroup?: boolean;
    isOwnMessage?: boolean;
    isHighlighted?: boolean;
    recentEmojis?: string[];
    messageIndex?: number;
    channelId?: ChannelId;
    totalMessageCount?: number;
    onEdit?: (messageId: string, newContent: string) => void;
    onDelete?: (messageId: string) => void;
    onReact?: (messageId: string, emoji: string) => void;
    onReply?: (message: MessageType) => void;
    onReplyClick?: (messageId: string) => void;
}

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────

export const MessageItem = React.memo(function MessageItem({
    id,
    message,
    isFirstInGroup = true,
    isOwnMessage = false,
    isHighlighted = false,
    recentEmojis = ["👍", "❤️", "😂"],
    messageIndex,
    channelId,
    totalMessageCount,
    onEdit,
    onDelete,
    onReact,
    onReply,
    onReplyClick,
}: MessageItemProps) {
    // ─────────────────────────────────────────────────────────────────────────
    // Hooks
    // ─────────────────────────────────────────────────────────────────────────

    const {
        isEditing,
        editContent,
        justEdited,
        setEditContent,
        startEdit,
        handleSave,
        handleCancel,
        handleKeyDown,
    } = useMessageEdit({
        initialContent: message.content,
        onEdit,
        messageId: message.id,
    });

    // ─────────────────────────────────────────────────────────────────────────
    // Local State
    // ─────────────────────────────────────────────────────────────────────────

    const [showEmojiPicker, setShowEmojiPicker] = React.useState(false);
    const [showMoreMenu, setShowMoreMenu] = React.useState(false);
    const [isHovered, setIsHovered] = React.useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);

    // Action bar visibility
    const isActionBarVisible = isHovered || showEmojiPicker || showMoreMenu;

    // ─────────────────────────────────────────────────────────────────────────
    // Callbacks
    // ─────────────────────────────────────────────────────────────────────────

    const handleDelete = React.useCallback(() => {
        setDeleteDialogOpen(true);
    }, []);

    const confirmDelete = React.useCallback(() => {
        onDelete?.(message.id);
        setDeleteDialogOpen(false);
        notify.success('Mesaj silindi');
    }, [message.id, onDelete]);

    const handleReact = React.useCallback((emoji: string) => {
        onReact?.(message.id, emoji);
    }, [message.id, onReact]);

    const handleReply = React.useCallback(() => {
        onReply?.(message);
    }, [message, onReply]);

    const handleReplyClick = React.useCallback(() => {
        if (message.replyTo) {
            onReplyClick?.(message.replyTo.id);
        }
    }, [message.replyTo, onReplyClick]);

    const handleDoubleClick = React.useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        if (isEditing) return;
        const target = e.target as HTMLElement;
        if (target.closest('button') || target.closest('a') || target.closest('input')) return;
        onReply?.(message);
    }, [isEditing, message, onReply]);

    // ─────────────────────────────────────────────────────────────────────────
    // Render
    // ─────────────────────────────────────────────────────────────────────────

    return (
        <>
            <ContextMenu>
                <ContextMenuTrigger asChild>
                    <motion.div
                        id={id}
                        variants={slideLeftExitVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        transition={m3Transitions.standard}
                        className={cn(
                            "group relative px-4 py-2 transition-colors duration-150 will-change-transform select-text",
                            isFirstInGroup && "mt-4",
                            isEditing && "!bg-surface-container-high/60 border-l-2 border-l-primary",
                            isHovered && "!bg-surface-container-high/60"
                        )}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        onDoubleClick={handleDoubleClick}
                    >
                        {/* Highlight overlay for scroll-to-reply */}
                        <motion.div
                            className="absolute inset-0 pointer-events-none rounded-lg"
                            initial={{ opacity: 0 }}
                            animate={isHighlighted ? {
                                opacity: [0, 0.5, 0, 0.5, 0],
                                backgroundColor: "var(--md-sys-color-primary-container)",
                            } : { opacity: 0 }}
                            transition={{ duration: M3_DURATION.extraLong4 * 2, ease: M3_EASING.emphasized }}
                        />

                        {/* Edit flash overlay */}
                        <motion.div
                            className="absolute inset-0 pointer-events-none rounded-md"
                            animate={justEdited ? primaryFlashAnimation : { backgroundColor: "rgba(0, 0, 0, 0)" }}
                            transition={{ duration: M3_DURATION.long2, ease: [0.05, 0.7, 0.1, 1] }}
                        />

                        <div className="flex gap-4">
                            {/* Avatar */}
                            <div className="w-10 flex-shrink-0">
                                {isFirstInGroup && (
                                    <motion.div
                                        className="relative"
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={m3Transitions.expressiveSpring}
                                    >
                                        <Avatar className="w-10 h-10 ring-2 ring-surface-container-low">
                                            <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                                                {message.author.avatar}
                                            </AvatarFallback>
                                        </Avatar>
                                        {message.author.isOnline && (
                                            <motion.div
                                                className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-surface-container-low"
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ ...m3Transitions.bouncySpring, delay: 0.1 }}
                                            />
                                        )}
                                    </motion.div>
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                {/* Header */}
                                {isFirstInGroup && (
                                    <div className="flex items-baseline gap-2 mb-0.5">
                                        <span className="font-semibold text-on-surface hover:underline cursor-pointer">
                                            {message.author.name}
                                        </span>
                                        <span className="text-xs text-on-surface-variant">{message.timestamp}</span>
                                    </div>
                                )}

                                {/* Reply Preview */}
                                {message.replyTo && (
                                    <ReplyPreview replyTo={message.replyTo} onClick={handleReplyClick} />
                                )}

                                {/* Edit Mode / Content */}
                                <AnimatePresence mode="wait">
                                    {isEditing ? (
                                        <motion.div
                                            key="editing"
                                            initial={{ opacity: 0, height: 0, y: -10 }}
                                            animate={{ opacity: 1, height: "auto", y: 0 }}
                                            exit={{ opacity: 0, height: 0, y: -10 }}
                                            transition={m3Transitions.emphasizedDecelerate}
                                        >
                                            <EditMode
                                                content={editContent}
                                                onChange={setEditContent}
                                                onSave={handleSave}
                                                onCancel={handleCancel}
                                                onKeyDown={handleKeyDown}
                                            />
                                        </motion.div>
                                    ) : (
                                        message.content && (
                                            <motion.p
                                                key="content"
                                                className="text-on-surface leading-relaxed"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={m3Transitions.standard}
                                            >
                                                {message.content}
                                                {message.isEdited && (
                                                    <motion.span
                                                        className="text-xs text-on-surface-variant ml-1"
                                                        initial={{ opacity: 0, scale: 0.8 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        transition={m3Transitions.expressiveSpring}
                                                    >
                                                        (düzenlendi)
                                                    </motion.span>
                                                )}
                                            </motion.p>
                                        )
                                    )}
                                </AnimatePresence>

                                {/* Media */}
                                <MessageMedia
                                    image={message.image}
                                    gif={message.gif}
                                    sticker={message.sticker}
                                    attachments={message.attachments}
                                />

                                {/* Reactions */}
                                {message.reactions && message.reactions.length > 0 && !isEditing && (
                                    <MessageReactions
                                        reactions={message.reactions}
                                        onReact={handleReact}
                                    />
                                )}
                            </div>
                        </div>

                        {/* Actions Bar */}
                        {!isEditing && (
                            <MessageActionsBar
                                isOwnMessage={isOwnMessage}
                                isVisible={isActionBarVisible}
                                messageId={message.id}
                                messageContent={message.content}
                                recentEmojis={recentEmojis}
                                channelId={channelId}
                                messageIndex={messageIndex}
                                totalMessageCount={totalMessageCount}
                                onEdit={startEdit}
                                onDelete={handleDelete}
                                onReply={handleReply}
                                onReact={handleReact}
                                showEmojiPicker={showEmojiPicker}
                                setShowEmojiPicker={setShowEmojiPicker}
                                showMoreMenu={showMoreMenu}
                                setShowMoreMenu={setShowMoreMenu}
                            />
                        )}
                    </motion.div>
                </ContextMenuTrigger>

                {/* Context Menu */}
                <MessageContextMenu
                    messageId={message.id}
                    messageContent={message.content}
                    isOwnMessage={isOwnMessage}
                    recentEmojis={recentEmojis}
                    channelId={channelId}
                    messageIndex={messageIndex}
                    totalMessageCount={totalMessageCount}
                    onEdit={startEdit}
                    onDelete={handleDelete}
                    onReply={handleReply}
                    onReact={handleReact}
                />
            </ContextMenu>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Mesajı Sil</AlertDialogTitle>
                        <AlertDialogDescription>
                            Bu mesajı silmek istediğinize emin misiniz? Bu işlem geri alınamaz.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>İptal</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmDelete}>Sil</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
});
