/**
 * useMiniPlayerState - Mini player state and controls hook
 */

"use client";

import React, { useState, useRef, useCallback, useEffect } from 'react';
import type { VideoPlayerSettings, ActiveVideo } from './types';
import { MIN_WIDTH, MAX_WIDTH, DEFAULT_WIDTH } from './constants';

interface UseMiniPlayerStateOptions {
    activeVideo: ActiveVideo | null;
    isPlaying: boolean;
    settings: VideoPlayerSettings;
    updateProgress: (time: number, duration: number) => void;
}

export function useMiniPlayerState({
    activeVideo,
    isPlaying,
    settings,
    updateProgress,
}: UseMiniPlayerStateOptions) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [mounted, setMounted] = useState(false);
    const [width, setWidth] = useState(DEFAULT_WIDTH);
    const [isResizing, setIsResizing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [localPlaying, setLocalPlaying] = useState(true);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Apply settings to video element
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = settings.playbackRate;
            videoRef.current.volume = settings.volume;
            videoRef.current.muted = settings.muted;
            videoRef.current.loop = settings.loop;
        }
    }, [settings.playbackRate, settings.volume, settings.muted, settings.loop]);

    // Restore playback position when video changes
    useEffect(() => {
        if (videoRef.current && activeVideo) {
            videoRef.current.currentTime = activeVideo.currentTime;
            if (isPlaying) {
                videoRef.current.play().catch(() => { });
                setLocalPlaying(true);
            }
        }
    }, [activeVideo?.id]);

    // Sync playing state
    useEffect(() => {
        if (videoRef.current) {
            if (isPlaying && localPlaying) {
                videoRef.current.play().catch(() => { });
            } else {
                videoRef.current.pause();
            }
        }
    }, [isPlaying, localPlaying]);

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

    // Toggle play/pause
    const togglePlay = useCallback(() => {
        setLocalPlaying(prev => !prev);
    }, []);

    // Handle time update
    const handleTimeUpdate = useCallback(() => {
        if (videoRef.current && activeVideo) {
            const currentTime = videoRef.current.currentTime;
            const videoDuration = videoRef.current.duration || 0;
            setProgress((currentTime / videoDuration) * 100);
            setDuration(videoDuration);
            updateProgress(currentTime, videoDuration);
        }
    }, [activeVideo, updateProgress]);

    // Handle seek
    const handleSeek = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        if (!videoRef.current) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        const newTime = percent * (videoRef.current.duration || 0);
        videoRef.current.currentTime = newTime;
    }, []);

    // Handle loaded metadata
    const handleLoadedMetadata = useCallback(() => {
        if (videoRef.current) {
            setDuration(videoRef.current.duration);
            videoRef.current.playbackRate = settings.playbackRate;
            videoRef.current.volume = settings.volume;
            videoRef.current.muted = settings.muted;
        }
    }, [settings.playbackRate, settings.volume, settings.muted]);

    // Calculate height for 16:9 aspect ratio
    const height = Math.round(width * 9 / 16);

    return {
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
    };
}
