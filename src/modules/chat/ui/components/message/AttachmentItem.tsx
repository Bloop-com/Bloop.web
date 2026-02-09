/**
 * AttachmentItem - Renders media attachments (images, videos, audio, documents)
 * 
 * Supports:
 * - Image/Video previews with spoiler blur
 * - Plyr video player integration
 * - Mini player (PiP) support
 * - Download functionality
 * - M3 animations and styling
 * 
 * Extracted from message-item.tsx for SRP compliance
 */

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { m3Transitions, M3_DURATION } from "@/lib/motion";
import { Icons } from "../material-icon";
import { useVideoPlayer } from "../VideoPlayerProvider";
import { PlyrVideoPlayer, PlyrVideoPlayerRef } from "../PlyrVideoPlayer";

export interface AttachmentItemProps {
    attachment: {
        id: string;
        name: string;
        url: string;
        type: 'image' | 'video' | 'audio' | 'document';
        size: number;
        mimeType: string;
        width?: number;
        height?: number;
        file?: File;
        isSpoiler?: boolean;
        altText?: string;
    };
    index: number;
}

export function AttachmentItem({ attachment, index }: AttachmentItemProps) {
    const [isRevealed, setIsRevealed] = React.useState(false);
    const videoRef = React.useRef<HTMLVideoElement>(null);
    const plyrRef = React.useRef<PlyrVideoPlayerRef>(null);
    const { showMiniPlayer, activeVideo, isMinimized } = useVideoPlayer();

    // Check if this video is currently in mini player
    const isInMiniPlayer = activeVideo?.id === attachment.id && isMinimized;

    // Format file size
    const formatSize = (bytes: number) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };

    // Programmatic download using original File object (fixes GUID filename issue)
    const handleDownload = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        const fileToDownload = attachment.file;

        if (fileToDownload) {
            const url = URL.createObjectURL(fileToDownload);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileToDownload.name;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        } else {
            const link = document.createElement('a');
            link.href = attachment.url;
            link.download = attachment.name;
            link.target = '_blank';
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    // Get icon for file type
    const getIcon = () => {
        switch (attachment.type) {
            case 'image': return <Icons.Image className="text-lg" />;
            case 'video': return <Icons.Image className="text-lg" />;
            case 'audio': return <Icons.Mic className="text-lg" />;
            default: return <Icons.AttachFile className="text-lg" />;
        }
    };

    // 🚨 FIX: Check if attachment is an image (handles both type field and mimeType)
    const isImageType = attachment.type === 'image' || attachment.mimeType?.startsWith('image/');

    // 🚨 FIX: Generate URL from file FIRST (original blob URL may be revoked after send)
    const imageUrl = React.useMemo(() => {
        // Priority 1: Create fresh URL from File object (guaranteed to work)
        if (attachment.file) {
            return URL.createObjectURL(attachment.file);
        }
        // Priority 2: Use http URLs (external images, mock data)
        if (attachment.url?.startsWith('http')) {
            return attachment.url;
        }
        // Priority 3: Use blob URL (may be revoked, but try anyway)
        if (attachment.url?.startsWith('blob:')) {
            return attachment.url;
        }
        // Fallback
        return attachment.url || '';
    }, [attachment.url, attachment.file]);

    // Image preview
    if (isImageType) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ ...m3Transitions.emphasizedDecelerate, delay: index * 0.05 }}
                className="relative group/attachment cursor-pointer"
            >
                <div
                    className="relative overflow-hidden max-w-md"
                    style={{
                        borderRadius: 'var(--md-sys-shape-corner-large)',
                        backgroundColor: 'var(--md-sys-color-surface-container)',
                        boxShadow: 'var(--md-sys-elevation-level1)',
                    }}
                >
                    <img
                        src={imageUrl}
                        alt={attachment.altText || attachment.name}
                        className="max-h-80 w-auto object-contain"
                        loading="lazy"
                        style={{
                            filter: attachment.isSpoiler && !isRevealed ? 'blur(24px)' : 'none',
                            transition: `filter ${M3_DURATION.medium3}s cubic-bezier(0.05, 0.7, 0.1, 1)`,
                        }}
                    />

                    {/* Spoiler Overlay */}
                    {attachment.isSpoiler && !isRevealed && (
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsRevealed(true);
                            }}
                            className="absolute inset-0 flex flex-col items-center justify-center gap-3 cursor-pointer"
                            style={{
                                background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%)',
                                backdropFilter: 'blur(8px)',
                            }}
                        >
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-14 h-14 rounded-full flex items-center justify-center"
                                style={{
                                    backgroundColor: 'var(--md-sys-color-secondary-container)',
                                    color: 'var(--md-sys-color-on-secondary-container)',
                                    boxShadow: 'var(--md-sys-elevation-level3)',
                                }}
                            >
                                <Icons.Visibility className="text-2xl" />
                            </motion.div>
                            <div className="text-center">
                                <p
                                    className="text-sm font-medium"
                                    style={{ color: 'var(--md-sys-color-inverse-on-surface)' }}
                                >
                                    Spoiler Görsel
                                </p>
                                <p
                                    className="text-xs mt-0.5"
                                    style={{ color: 'rgba(255, 255, 255, 0.7)' }}
                                >
                                    Görüntülemek için tıkla
                                </p>
                            </div>
                        </motion.button>
                    )}

                    {/* Hover overlay */}
                    {(!attachment.isSpoiler || isRevealed) && (
                        <div
                            className="absolute inset-0 opacity-0 group-hover/attachment:opacity-100 transition-opacity pointer-events-none"
                            style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.5) 100%)' }}
                        >
                            {/* Top Right Download */}
                            <div className="absolute top-3 right-3 pointer-events-auto">
                                <motion.button
                                    onClick={handleDownload}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md"
                                    style={{
                                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                        color: 'white',
                                        boxShadow: 'var(--md-sys-elevation-level1)',
                                    }}
                                    title="İndir"
                                >
                                    <Icons.Download className="text-base" />
                                </motion.button>
                            </div>

                            {/* Bottom Info */}
                            <div className="absolute bottom-3 left-3 right-3 pointer-events-auto">
                                <div
                                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md max-w-full"
                                    style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
                                >
                                    <Icons.Image className="text-sm text-white" />
                                    <span className="text-xs text-white font-medium truncate">
                                        {attachment.name}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>
        );
    }

    // Video player with Plyr controls
    if (attachment.type === 'video') {
        // If spoiler and not revealed, show spoiler overlay
        if (attachment.isSpoiler && !isRevealed) {
            return (
                <motion.div
                    initial={{ opacity: 0, scale: 0.92, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ ...m3Transitions.emphasizedDecelerate, delay: index * 0.05 }}
                    className="relative group/attachment"
                >
                    <div
                        className="relative overflow-hidden max-w-lg"
                        style={{
                            borderRadius: 'var(--md-sys-shape-corner-large)',
                            backgroundColor: 'var(--md-sys-color-surface-container)',
                            boxShadow: 'var(--md-sys-elevation-level1)',
                            aspectRatio: '16/9',
                            minWidth: '320px',
                        }}
                    >
                        {/* Blurred placeholder */}
                        <video
                            src={attachment.url}
                            className="w-full h-full object-cover"
                            preload="metadata"
                            style={{ filter: 'blur(24px)' }}
                        />

                        {/* Spoiler Overlay */}
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsRevealed(true);
                            }}
                            className="absolute inset-0 flex flex-col items-center justify-center gap-3 cursor-pointer"
                            style={{
                                background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%)',
                                backdropFilter: 'blur(8px)',
                            }}
                        >
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-16 h-16 rounded-full flex items-center justify-center"
                                style={{
                                    backgroundColor: 'var(--md-sys-color-primary)',
                                    color: 'var(--md-sys-color-on-primary)',
                                    boxShadow: 'var(--md-sys-elevation-level3)',
                                }}
                            >
                                <Icons.PlayArrow className="text-3xl" />
                            </motion.div>
                            <div className="text-center">
                                <p
                                    className="text-sm font-medium"
                                    style={{ color: 'var(--md-sys-color-inverse-on-surface)' }}
                                >
                                    Spoiler Video
                                </p>
                                <p
                                    className="text-xs mt-0.5"
                                    style={{ color: 'rgba(255, 255, 255, 0.7)' }}
                                >
                                    Görüntülemek için tıkla
                                </p>
                            </div>
                        </motion.button>
                    </div>
                </motion.div>
            );
        }

        // Revealed or non-spoiler video - show Plyr player
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ ...m3Transitions.emphasizedDecelerate, delay: index * 0.05 }}
                className="relative group/attachment max-w-lg"
            >
                <div
                    className="relative overflow-hidden"
                    style={{
                        borderRadius: 'var(--md-sys-shape-corner-large)',
                        boxShadow: 'var(--md-sys-elevation-level1)',
                        opacity: isInMiniPlayer ? 0.4 : 1,
                        transition: 'opacity 0.3s ease',
                    }}
                >
                    <PlyrVideoPlayer
                        ref={plyrRef}
                        src={attachment.url}
                        className="max-h-96"
                        onTimeUpdate={(time) => {
                            if (videoRef.current) {
                                videoRef.current.currentTime = time;
                            }
                        }}
                    />

                    {/* Mini Player Active Indicator */}
                    {isInMiniPlayer && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 flex items-center justify-center pointer-events-none"
                            style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
                        >
                            <div
                                className="flex items-center gap-2 px-4 py-2 rounded-full"
                                style={{
                                    backgroundColor: 'var(--md-sys-color-surface-container-high)',
                                    color: 'var(--md-sys-color-on-surface)',
                                    boxShadow: 'var(--md-sys-elevation-level2)',
                                }}
                            >
                                <Icons.PictureInPicture className="text-sm" />
                                <span className="text-xs font-medium">Mini Oynatıcıda</span>
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Hover overlay for PiP and Download */}
                {!isInMiniPlayer && (
                    <div
                        className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover/attachment:opacity-100 transition-opacity z-10"
                    >
                        <motion.button
                            onClick={(e) => {
                                e.stopPropagation();
                                showMiniPlayer({
                                    id: attachment.id,
                                    url: attachment.url,
                                    name: attachment.name,
                                    currentTime: plyrRef.current?.getCurrentTime() || 0,
                                });
                            }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md"
                            style={{
                                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                                color: 'white',
                                boxShadow: 'var(--md-sys-elevation-level2)',
                            }}
                            title="Mini Oynatıcı"
                        >
                            <Icons.PictureInPicture className="text-base" />
                        </motion.button>
                        <motion.button
                            onClick={handleDownload}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md"
                            style={{
                                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                                color: 'white',
                                boxShadow: 'var(--md-sys-elevation-level2)',
                            }}
                            title="İndir"
                        >
                            <Icons.Download className="text-base" />
                        </motion.button>
                    </div>
                )}
            </motion.div>
        );
    }

    // Document/Audio card
    return (
        <motion.button
            onClick={handleDownload}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...m3Transitions.emphasizedDecelerate, delay: index * 0.05 }}
            className="flex items-center gap-3 bg-surface-container hover:bg-surface-container-high rounded-xl p-3 border border-outline-variant/30 shadow-e1 transition-colors cursor-pointer max-w-sm text-left"
        >
            <div className="w-10 h-10 bg-surface-container-highest rounded-lg flex items-center justify-center text-on-surface-variant">
                {getIcon()}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm text-on-surface font-medium truncate">{attachment.name}</p>
                <p className="text-xs text-on-surface-variant">{formatSize(attachment.size)}</p>
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-highest transition-colors">
                <Icons.Download className="text-lg" />
            </div>
        </motion.button>
    );
}
