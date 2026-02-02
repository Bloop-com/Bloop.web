/**
 * MiniPlayerPortal - Floating mini video player
 */

"use client";

import React from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Icons } from '../material-icon';
import { m3Transitions } from '@/lib/motion';
import { useVideoPlayer } from './VideoPlayerContext';
import { useMiniPlayerState } from './useMiniPlayerState';
import { formatTime } from './constants';

export function MiniPlayerPortal() {
    const {
        activeVideo,
        isMinimized,
        isPlaying,
        settings,
        hideMiniPlayer,
        maximizeVideo,
        updateProgress,
    } = useVideoPlayer();

    const {
        videoRef,
        containerRef,
        mounted,
        width,
        height,
        isResizing,
        progress,
        duration,
        localPlaying,
        handleResizeStart,
        togglePlay,
        handleTimeUpdate,
        handleSeek,
        handleLoadedMetadata,
        setLocalPlaying,
    } = useMiniPlayerState({
        activeVideo,
        isPlaying,
        settings,
        updateProgress,
    });

    if (!mounted || !activeVideo || !isMinimized) return null;

    return createPortal(
        <AnimatePresence>
            <motion.div
                ref={containerRef}
                initial={{ opacity: 0, scale: 0.8, y: 100 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 100 }}
                transition={m3Transitions.emphasizedDecelerate}
                className="fixed bottom-6 right-6 z-[9999] overflow-hidden"
                style={{
                    width: width,
                    borderRadius: 'var(--md-sys-shape-corner-extra-large)',
                    backgroundColor: 'var(--md-sys-color-surface-container-high)',
                    boxShadow: 'var(--md-sys-elevation-level4)',
                    border: '1px solid var(--md-sys-color-outline-variant)',
                }}
                drag
                dragMomentum={false}
                dragElastic={0.1}
            >
                {/* Resize Handle - Left Edge */}
                <div
                    onMouseDown={handleResizeStart}
                    className="absolute left-0 top-0 bottom-0 w-2 z-20 cursor-ew-resize group"
                >
                    <div
                        className="absolute left-1 top-1/2 -translate-y-1/2 w-0.5 h-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ backgroundColor: 'var(--md-sys-color-outline)' }}
                    />
                </div>

                {/* Size Indicator */}
                <AnimatePresence>
                    {isResizing && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute top-2 left-1/2 -translate-x-1/2 z-30 px-2 py-0.5 rounded-md text-xs font-medium"
                            style={{
                                backgroundColor: 'var(--md-sys-color-inverse-surface)',
                                color: 'var(--md-sys-color-inverse-on-surface)',
                            }}
                        >
                            {width} × {height}px
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Video Container */}
                <div className="relative" style={{ height: height }}>
                    <video
                        ref={videoRef}
                        src={activeVideo.url}
                        className="w-full h-full object-cover"
                        onTimeUpdate={handleTimeUpdate}
                        onLoadedMetadata={handleLoadedMetadata}
                        onPlay={() => setLocalPlaying(true)}
                        onPause={() => setLocalPlaying(false)}
                    />

                    {/* Gradient Overlay */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 30%, transparent 60%, rgba(0,0,0,0.6) 100%)',
                        }}
                    />

                    {/* Top Controls */}
                    <div className="absolute top-2 right-2 flex gap-1">
                        <motion.button
                            onClick={(e) => { e.stopPropagation(); maximizeVideo(); }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-md"
                            style={{
                                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                color: 'white',
                            }}
                            title="Genişlet"
                        >
                            <Icons.OpenInFull className="text-xs" />
                        </motion.button>
                        <motion.button
                            onClick={(e) => { e.stopPropagation(); hideMiniPlayer(); }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-md"
                            style={{
                                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                color: 'white',
                            }}
                            title="Kapat"
                        >
                            <Icons.Close className="text-xs" />
                        </motion.button>
                    </div>

                    {/* Center Play Button */}
                    <motion.button
                        onClick={(e) => { e.stopPropagation(); togglePlay(); }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md"
                        style={{
                            backgroundColor: 'var(--md-sys-color-primary)',
                            color: 'var(--md-sys-color-on-primary)',
                            boxShadow: 'var(--md-sys-elevation-level3)',
                        }}
                    >
                        {localPlaying ? <Icons.Pause className="text-lg" /> : <Icons.PlayArrow className="text-lg" />}
                    </motion.button>
                </div>

                {/* Bottom Control Bar */}
                <div
                    className="px-3 py-2 space-y-2"
                    style={{ backgroundColor: 'var(--md-sys-color-surface-container-highest)' }}
                >
                    {/* Progress Bar */}
                    <div
                        className="h-1 rounded-full cursor-pointer relative group"
                        style={{ backgroundColor: 'var(--md-sys-color-surface-variant)' }}
                        onClick={handleSeek}
                    >
                        <div
                            className="h-full rounded-full transition-all"
                            style={{
                                width: `${progress}%`,
                                backgroundColor: 'var(--md-sys-color-primary)',
                            }}
                        />
                    </div>

                    {/* Info Row */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                            <span style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
                                <Icons.VideoLibrary className="text-xs flex-shrink-0" />
                            </span>
                            <span
                                className="text-xs font-medium truncate"
                                style={{ color: 'var(--md-sys-color-on-surface)' }}
                            >
                                {activeVideo.name}
                            </span>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                            {/* Speed Badge */}
                            {settings.playbackRate !== 1 && (
                                <span
                                    className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                                    style={{
                                        backgroundColor: 'var(--md-sys-color-tertiary-container)',
                                        color: 'var(--md-sys-color-on-tertiary-container)',
                                    }}
                                >
                                    {settings.playbackRate}x
                                </span>
                            )}
                            <span
                                className="text-xs tabular-nums"
                                style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
                            >
                                {formatTime(activeVideo.currentTime)} / {formatTime(duration)}
                            </span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>,
        document.body
    );
}
