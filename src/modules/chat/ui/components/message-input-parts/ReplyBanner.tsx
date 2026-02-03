/**
 * ReplyBanner - Reply-to message preview banner
 * 
 * PHASE 8: Now properly shows type labels BEFORE content.
 * For media types (gif, sticker, image, etc.) shows icon + label.
 * For text shows the actual content.
 * 
 * Displays the message being replied to with cancel action
 */

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { m3Transitions } from "@/lib/motion";
import { M3_MOTION } from "../../shared/constants";
import { Icons } from "../material-icon";

interface ReplyBannerProps {
    replyingTo: {
        id: string;
        author: string;
        content: string;
        /** Content type for proper display */
        type?: 'text' | 'image' | 'gif' | 'sticker' | 'file' | 'video' | 'audio' | 'document';
    };
    onCancel: () => void;
}

/**
 * Format reply content based on message type
 * CRITICAL: Check type FIRST for media messages, then show content for text
 */
function formatReplyContent(replyingTo: ReplyBannerProps['replyingTo']): React.ReactNode {
    // 🚨 CHECK TYPE FIRST - Media types get icon + label
    switch (replyingTo.type) {
        case 'image':
            return (
                <span className="flex items-center gap-1">
                    <Icons.Image className="text-sm" />
                    <span>Fotoğraf</span>
                </span>
            );
        case 'sticker':
            return (
                <span className="flex items-center gap-1">
                    <Icons.StickyNote2 className="text-sm" />
                    <span>Çıkartma</span>
                </span>
            );
        case 'gif':
            return (
                <span className="flex items-center gap-1">
                    <Icons.Gif className="text-sm" />
                    <span>GIF</span>
                </span>
            );
        case 'video':
            return (
                <span className="flex items-center gap-1">
                    <Icons.VideoLibrary className="text-sm" />
                    <span>Video</span>
                </span>
            );
        case 'audio':
            return (
                <span className="flex items-center gap-1">
                    <Icons.Mic className="text-sm" />
                    <span>Ses</span>
                </span>
            );
        case 'file':
        case 'document':
            return (
                <span className="flex items-center gap-1">
                    <Icons.AttachFile className="text-sm" />
                    <span>Dosya</span>
                </span>
            );
        case 'text':
        default:
            // For text messages, show content preview
            const content = replyingTo.content || '';

            // If content is empty but no type, show placeholder
            if (!content.trim()) {
                return (
                    <span className="flex items-center gap-1">
                        <Icons.Image className="text-sm" />
                        <span>Medya</span>
                    </span>
                );
            }

            // Truncate long messages
            if (content.length > 60) {
                return content.substring(0, 57) + '...';
            }

            return content;
    }
}

export const ReplyBanner = React.memo(function ReplyBanner({ replyingTo, onCancel }: ReplyBannerProps) {
    const displayContent = formatReplyContent(replyingTo);

    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={m3Transitions.emphasizedDecelerate}
            className="flex items-center justify-between px-4 py-2"
            style={{
                backgroundColor: "var(--md-sys-color-surface-container-high)",
                borderBottom: "1px solid var(--md-sys-color-outline-variant)",
            }}
        >
            <div className="flex items-center gap-2 min-w-0 flex-1">
                <span
                    className="flex-shrink-0"
                    style={{ color: "var(--md-sys-color-primary)" }}
                >
                    <Icons.Reply className="text-sm" />
                </span>
                <span
                    className="text-sm font-medium truncate"
                    style={{ color: "var(--md-sys-color-primary)" }}
                >
                    {replyingTo.author}
                </span>
                <span
                    className="text-xs truncate flex items-center"
                    style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                >
                    {displayContent}
                </span>
            </div>
            <button
                onClick={onCancel}
                className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ml-2"
                style={{
                    color: "var(--md-sys-color-on-surface-variant)",
                    transition: `background-color ${M3_MOTION.short3} ${M3_MOTION.standard}`,
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "var(--md-sys-color-surface-container-highest)";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                }}
                title="Yanıtı iptal et"
            >
                <Icons.Close className="text-sm" />
            </button>
        </motion.div>
    );
});
