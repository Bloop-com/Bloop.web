/**
 * MessageMedia - Renders all message media types
 * 
 * Handles image, gif, sticker and attachments rendering with M3 animations
 */

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { m3Transitions } from "@/lib/motion";
import { AttachmentItem, AttachmentItemProps } from "./AttachmentItem";

interface MessageMediaProps {
    image?: string;
    gif?: {
        url: string;
        title?: string;
    };
    sticker?: {
        url: string;
        name: string;
    };
    attachments?: AttachmentItemProps['attachment'][];
}

export const MessageMedia = React.memo(function MessageMedia({
    image,
    gif,
    sticker,
    attachments,
}: MessageMediaProps) {
    return (
        <>
            {/* Image */}
            {image && (
                <motion.div
                    className="mt-2 max-w-lg"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...m3Transitions.emphasizedDecelerate, delay: 0.1 }}
                >
                    <div className="relative bg-surface-container rounded-xl overflow-hidden shadow-e1 group/img cursor-pointer">
                        <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-primary/20 to-tertiary/20">
                            <div className="text-center">
                                <span className="text-4xl">🖥️</span>
                                <p className="text-sm text-on-surface-variant mt-2">RTX 5090 - 24GB GDDR7</p>
                            </div>
                        </div>
                        <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/10 transition-colors" />
                    </div>
                </motion.div>
            )}

            {/* GIF */}
            {gif && (
                <motion.div
                    className="mt-2 max-w-md"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...m3Transitions.emphasizedDecelerate, delay: 0.1 }}
                >
                    <div className="relative bg-surface-container rounded-xl overflow-hidden shadow-e1 cursor-pointer">
                        <img
                            src={gif.url}
                            alt={gif.title || "GIF"}
                            className="w-full h-auto max-h-80 object-contain"
                            loading="lazy"
                        />
                    </div>
                </motion.div>
            )}

            {/* Sticker */}
            {sticker && (
                <motion.div
                    className="mt-2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ ...m3Transitions.expressiveSpring }}
                >
                    <img
                        src={sticker.url}
                        alt={sticker.name}
                        className="w-32 h-32 object-contain"
                        loading="lazy"
                    />
                </motion.div>
            )}

            {/* Attachments */}
            {attachments && attachments.length > 0 && (
                <motion.div
                    className="mt-2 flex flex-wrap gap-2"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...m3Transitions.emphasizedDecelerate, delay: 0.1 }}
                >
                    {attachments.map((attachment, index) => (
                        <AttachmentItem key={attachment.id} attachment={attachment} index={index} />
                    ))}
                </motion.div>
            )}
        </>
    );
});
