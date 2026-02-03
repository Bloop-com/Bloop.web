/**
 * ReplyPreview - Displays the replied-to message preview
 * 
 * PHASE 8: Fixed to check TYPE FIRST for media messages.
 * WhatsApp-style reply preview with icon indicators for different content types
 */

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { m3Transitions } from "@/lib/motion";
import { Icons } from "../material-icon";

interface ReplyToData {
    id: string;
    author: string;
    content?: string;
    type?: 'text' | 'gif' | 'sticker' | 'image' | 'video' | 'audio' | 'document';
}

interface ReplyPreviewProps {
    replyTo: ReplyToData;
    onClick: () => void;
}

export function ReplyPreview({ replyTo, onClick }: ReplyPreviewProps) {
    const renderContent = () => {
        // 🚨 CHECK TYPE FIRST - Media types get icon + label regardless of content
        switch (replyTo.type) {
            case 'gif':
                return (
                    <>
                        <Icons.Gif className="text-base" />
                        <span>GIF</span>
                    </>
                );
            case 'sticker':
                return (
                    <>
                        <Icons.StickyNote2 className="text-base" />
                        <span>Çıkartma</span>
                    </>
                );
            case 'image':
                return (
                    <>
                        <Icons.Image className="text-base" />
                        <span>Fotoğraf</span>
                    </>
                );
            case 'video':
                return (
                    <>
                        <Icons.VideoLibrary className="text-base" />
                        <span>Video</span>
                    </>
                );
            case 'audio':
                return (
                    <>
                        <Icons.Mic className="text-base" />
                        <span>Ses</span>
                    </>
                );
            case 'document':
                return (
                    <>
                        <Icons.AttachFile className="text-base" />
                        <span>Dosya</span>
                    </>
                );
            case 'text':
            default:
                // For text type, show actual content
                if (replyTo.content && replyTo.content.trim()) {
                    return replyTo.content;
                }
                // Fallback for empty content with no type
                return <span className="italic">Mesaj</span>;
        }
    };

    return (
        <motion.div
            className="mb-2 rounded-lg overflow-hidden cursor-pointer"
            style={{
                backgroundColor: "var(--md-sys-color-surface-container-high)",
                borderLeft: "3px solid var(--md-sys-color-primary)",
            }}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={m3Transitions.emphasizedDecelerate}
            whileHover={{
                backgroundColor: "var(--md-sys-color-surface-container-highest)",
            }}
            onClick={onClick}
        >
            <div className="px-3 py-2">
                <p
                    className="text-xs font-medium mb-0.5"
                    style={{ color: "var(--md-sys-color-primary)" }}
                >
                    {replyTo.author}
                </p>
                <p
                    className="text-sm line-clamp-2 flex items-center gap-1"
                    style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                >
                    {renderContent()}
                </p>
            </div>
        </motion.div>
    );
}
