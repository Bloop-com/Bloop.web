"use client";

import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Icons } from './material-icon';
import { m3Transitions, M3_DURATION, M3_EASING } from '@/lib/motion';

// Types
interface MiniPlayerVideo {
    id: string;
    url: string;
    name: string;
    currentTime: number;
    playbackRate?: number;
}

interface MiniPlayerContextType {
    activeVideo: MiniPlayerVideo | null;
    isMinimized: boolean;
    showMiniPlayer: (video: MiniPlayerVideo) => void;
    hideMiniPlayer: () => void;
    updateCurrentTime: (time: number) => void;
    setMinimized: (minimized: boolean) => void;
}

const MiniPlayerContext = createContext<MiniPlayerContextType | null>(null);

export function useMiniPlayer() {
    const context = useContext(MiniPlayerContext);
    if (!context) {
        throw new Error('useMiniPlayer must be used within MiniPlayerProvider');
    }
    return context;
}

// Size constraints
const MIN_WIDTH = 280;
const MAX_WIDTH = 640;
const DEFAULT_WIDTH = 360;

// Mini Player Component
function MiniPlayerPortal() {
    const { activeVideo, isMinimized, hideMiniPlayer, updateCurrentTime, setMinimized } = useMiniPlayer();
    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const [mounted, setMounted] = useState(false);
    const [width, setWidth] = useState(DEFAULT_WIDTH);
    const [isResizing, setIsResizing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Restore playback position and speed when video changes
    useEffect(() => {
        if (videoRef.current && activeVideo) {
            videoRef.current.currentTime = activeVideo.currentTime;
            videoRef.current.playbackRate = activeVideo.playbackRate || 1;
            if (isPlaying) {
                videoRef.current.play().catch(() => { });
            }
        }
    }, [activeVideo?.id]);

    // Resize handler
    const handleResizeStart = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsResizing(true);

        const startX = e.clientX;
        const startWidth = width;

        const handleMouseMove = (moveEvent: MouseEvent) => {
            const deltaX = startX - moveEvent.clientX;
            const newWidth = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, startWidth + deltaX));
            setWidth(newWidth);
        };

        const handleMouseUp = () => {
            setIsResizing(false);
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    }, [width]);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleTimeUpdate = () => {
        if (videoRef.current) {
            updateCurrentTime(videoRef.current.currentTime);
            setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100 || 0);
        }
    };

    const handleLoadedMetadata = () => {
        if (videoRef.current) {
            setDuration(videoRef.current.duration);
        }
    };

    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (videoRef.current) {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percentage = clickX / rect.width;
            videoRef.current.currentTime = percentage * videoRef.current.duration;
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleExpand = () => {
        setMinimized(false);
    };

    if (!mounted || !activeVideo || !isMinimized) return null;

    const height = Math.round(width * 9 / 16);

    return createPortal(
        <AnimatePresence>
            <motion.div
                ref={containerRef}
                initial={{ opacity: 0, scale: 0.85, y: 80, x: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 80, x: 40 }}
                transition={m3Transitions.emphasizedDecelerate}
                className="fixed bottom-6 right-6 z-[9999] overflow-hidden"
                style={{
                    width: width,
                    borderRadius: 'var(--md-sys-shape-corner-extra-large)',
                    backgroundColor: 'var(--md-sys-color-surface-container-high)',
                    boxShadow: 'var(--md-sys-elevation-level4)',
                    border: '1px solid var(--md-sys-color-outline-variant)',
                }}
                drag={!isResizing}
                dragMomentum={false}
                dragElastic={0.05}
            >
                {/* Resize Handle - Left Edge */}
                <div
                    onMouseDown={handleResizeStart}
                    className="absolute left-0 top-0 bottom-0 w-3 z-20 cursor-ew-resize group"
                >
                    <div
                        className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-12 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{
                            backgroundColor: isResizing ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)',
                        }}
                    />
                </div>

                {/* Video Container */}
                <div className="relative" style={{ height: height, backgroundColor: 'var(--md-sys-color-scrim)' }}>
                    <video
                        ref={videoRef}
                        src={activeVideo.url}
                        className="w-full h-full object-contain"
                        onTimeUpdate={handleTimeUpdate}
                        onLoadedMetadata={handleLoadedMetadata}
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onEnded={() => setIsPlaying(false)}
                    />

                    {/* Center Play/Pause Button - Always Visible Overlay */}
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: M3_DURATION.short3 }}
                        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.5) 100%)' }}
                    >
                        <motion.button
                            onClick={togglePlay}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            transition={m3Transitions.expressiveSpring}
                            className="w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-sm"
                            style={{
                                backgroundColor: 'var(--md-sys-color-primary)',
                                color: 'var(--md-sys-color-on-primary)',
                                boxShadow: 'var(--md-sys-elevation-level3)',
                            }}
                        >
                            {isPlaying ? (
                                <Icons.Pause className="text-2xl" />
                            ) : (
                                <Icons.PlayArrow className="text-2xl" />
                            )}
                        </motion.button>

                        {/* Top Right Controls */}
                        <div className="absolute top-2 right-2 flex gap-1">
                            <motion.button
                                onClick={handleExpand}
                                whileHover={{ scale: 1.1, backgroundColor: 'rgba(var(--md-sys-color-surface-container-highest-rgb, 255 255 255), 0.9)' }}
                                whileTap={{ scale: 0.95 }}
                                className="w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md"
                                style={{
                                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                    color: 'var(--md-sys-color-inverse-on-surface)',
                                }}
                                title="Tam Ekran"
                            >
                                <Icons.OpenInFull className="text-sm" />
                            </motion.button>
                            <motion.button
                                onClick={hideMiniPlayer}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md"
                                style={{
                                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                    color: 'var(--md-sys-color-inverse-on-surface)',
                                }}
                                title="Kapat"
                            >
                                <Icons.Close className="text-sm" />
                            </motion.button>
                        </div>
                    </motion.div>

                    {/* Size Indicator */}
                    <AnimatePresence>
                        {isResizing && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="absolute top-3 left-4 px-3 py-1.5 rounded-full text-xs font-medium"
                                style={{
                                    backgroundColor: 'var(--md-sys-color-inverse-surface)',
                                    color: 'var(--md-sys-color-inverse-on-surface)',
                                    boxShadow: 'var(--md-sys-elevation-level2)',
                                }}
                            >
                                {width} × {height}px
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Bottom Controls Bar */}
                <div
                    className="px-3 py-2 space-y-2"
                    style={{ backgroundColor: 'var(--md-sys-color-surface-container-highest)' }}
                >
                    {/* Progress Bar */}
                    <div
                        onClick={handleProgressClick}
                        className="group/progress h-1 rounded-full cursor-pointer overflow-hidden"
                        style={{ backgroundColor: 'var(--md-sys-color-surface-variant)' }}
                    >
                        <motion.div
                            className="h-full rounded-full group-hover/progress:h-1.5 transition-all"
                            style={{
                                width: `${progress}%`,
                                backgroundColor: 'var(--md-sys-color-primary)',
                            }}
                        />
                    </div>

                    {/* Info Row */}
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex-1 min-w-0">
                            <p
                                className="text-xs font-medium truncate"
                                style={{ color: 'var(--md-sys-color-on-surface)' }}
                            >
                                {activeVideo.name}
                            </p>
                            <p
                                className="text-[10px]"
                                style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
                            >
                                {formatTime(videoRef.current?.currentTime || 0)} / {formatTime(duration)}
                            </p>
                        </div>

                        {/* Drag Handle Indicator */}
                        <div
                            className="flex items-center gap-0.5 opacity-50"
                            title="Sürükle"
                        >
                            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--md-sys-color-outline)' }} />
                            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--md-sys-color-outline)' }} />
                            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--md-sys-color-outline)' }} />
                        </div>
                    </div>
                </div>

                {/* Corner Resize Handle */}
                <div
                    onMouseDown={handleResizeStart}
                    className="absolute bottom-0 left-0 w-6 h-6 cursor-nesw-resize group z-20"
                >
                    <svg
                        className="absolute bottom-1 left-1 w-3 h-3 opacity-30 group-hover:opacity-70 transition-opacity"
                        viewBox="0 0 10 10"
                        style={{ color: 'var(--md-sys-color-outline)' }}
                    >
                        <path d="M0 10L10 0M0 6L6 0M0 2L2 0" stroke="currentColor" strokeWidth="1.5" fill="none" />
                    </svg>
                </div>
            </motion.div>
        </AnimatePresence>,
        document.body
    );
}

// Provider Component
export function MiniPlayerProvider({ children }: { children: React.ReactNode }) {
    const [activeVideo, setActiveVideo] = useState<MiniPlayerVideo | null>(null);
    const [isMinimized, setIsMinimized] = useState(false);

    const showMiniPlayer = useCallback((video: MiniPlayerVideo) => {
        setActiveVideo(video);
        setIsMinimized(true);
    }, []);

    const hideMiniPlayer = useCallback(() => {
        setActiveVideo(null);
        setIsMinimized(false);
    }, []);

    const updateCurrentTime = useCallback((time: number) => {
        setActiveVideo(prev => prev ? { ...prev, currentTime: time } : null);
    }, []);

    const setMinimized = useCallback((minimized: boolean) => {
        setIsMinimized(minimized);
    }, []);

    return (
        <MiniPlayerContext.Provider value={{
            activeVideo,
            isMinimized,
            showMiniPlayer,
            hideMiniPlayer,
            updateCurrentTime,
            setMinimized,
        }}>
            {children}
            <MiniPlayerPortal />
        </MiniPlayerContext.Provider>
    );
}
