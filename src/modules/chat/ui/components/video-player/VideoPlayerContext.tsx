/**
 * VideoPlayerContext - Context and hook for video player state
 */

"use client";

import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import type { VideoPlayerSettings, ActiveVideo, VideoPlayerContextType } from './types';
import { DEFAULT_SETTINGS, STORAGE_KEY, POSITION_STORAGE_KEY } from './constants';
import { MiniPlayerPortal } from './MiniPlayerPortal';

const VideoPlayerContext = createContext<VideoPlayerContextType | null>(null);

export function useVideoPlayer() {
    const context = useContext(VideoPlayerContext);
    if (!context) {
        throw new Error('useVideoPlayer must be used within VideoPlayerProvider');
    }
    return context;
}

export function VideoPlayerProvider({ children }: { children: React.ReactNode }) {
    // Settings state with localStorage persistence
    const [settings, setSettings] = useState<VideoPlayerSettings>(DEFAULT_SETTINGS);
    const [activeVideo, setActiveVideo] = useState<ActiveVideo | null>(null);
    const [isMinimized, setIsMinimized] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [mounted, setMounted] = useState(false);

    // Video position cache (for remember position feature)
    const positionsRef = useRef<Record<string, number>>({});

    // Load settings from localStorage on mount
    useEffect(() => {
        setMounted(true);
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                setSettings(prev => ({ ...prev, ...parsed }));
            }

            const positions = localStorage.getItem(POSITION_STORAGE_KEY);
            if (positions) {
                positionsRef.current = JSON.parse(positions);
            }
        } catch (error) {
            console.warn('Failed to load video player settings:', error);
        }
    }, []);

    // Save settings to localStorage when they change
    useEffect(() => {
        if (mounted) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
            } catch (error) {
                console.warn('Failed to save video player settings:', error);
            }
        }
    }, [settings, mounted]);

    // Save positions periodically
    const savePositions = useCallback(() => {
        try {
            localStorage.setItem(POSITION_STORAGE_KEY, JSON.stringify(positionsRef.current));
        } catch (error) {
            console.warn('Failed to save video positions:', error);
        }
    }, []);

    // Update settings
    const updateSettings = useCallback((updates: Partial<VideoPlayerSettings>) => {
        setSettings(prev => ({ ...prev, ...updates }));
    }, []);

    // Reset settings to defaults
    const resetSettings = useCallback(() => {
        setSettings(DEFAULT_SETTINGS);
    }, []);

    // Play video
    const playVideo = useCallback((video: ActiveVideo) => {
        // If remember position is enabled, restore position
        if (settings.rememberPosition && positionsRef.current[video.id]) {
            video = { ...video, currentTime: positionsRef.current[video.id] };
        }
        setActiveVideo(video);
        setIsPlaying(true);
        setIsMinimized(false);
    }, [settings.rememberPosition]);

    // Pause video
    const pauseVideo = useCallback(() => {
        setIsPlaying(false);
    }, []);

    // Close video
    const closeVideo = useCallback(() => {
        if (activeVideo && settings.rememberPosition) {
            positionsRef.current[activeVideo.id] = activeVideo.currentTime;
            savePositions();
        }
        setActiveVideo(null);
        setIsPlaying(false);
        setIsMinimized(false);
    }, [activeVideo, settings.rememberPosition, savePositions]);

    // Minimize to mini player
    const minimizeVideo = useCallback(() => {
        setIsMinimized(true);
    }, []);

    // Maximize from mini player
    const maximizeVideo = useCallback(() => {
        setIsMinimized(false);
    }, []);

    // Seek to position
    const seekTo = useCallback((time: number) => {
        if (activeVideo) {
            setActiveVideo(prev => prev ? { ...prev, currentTime: time } : null);
        }
    }, [activeVideo]);

    // Update progress
    const updateProgress = useCallback((time: number, duration: number) => {
        if (activeVideo) {
            setActiveVideo(prev => prev ? { ...prev, currentTime: time, duration } : null);
            if (settings.rememberPosition) {
                positionsRef.current[activeVideo.id] = time;
            }
        }
    }, [activeVideo, settings.rememberPosition]);

    // Show mini player (legacy compatibility)
    const showMiniPlayer = useCallback((video: ActiveVideo) => {
        // If remember position is enabled, restore position
        if (settings.rememberPosition && positionsRef.current[video.id] && video.currentTime === 0) {
            video = { ...video, currentTime: positionsRef.current[video.id] };
        }
        setActiveVideo(video);
        setIsMinimized(true);
        setIsPlaying(true);
    }, [settings.rememberPosition]);

    // Hide mini player
    const hideMiniPlayer = useCallback(() => {
        if (activeVideo && settings.rememberPosition) {
            positionsRef.current[activeVideo.id] = activeVideo.currentTime;
            savePositions();
        }
        setActiveVideo(null);
        setIsMinimized(false);
        setIsPlaying(false);
    }, [activeVideo, settings.rememberPosition, savePositions]);

    // Check if video is active
    const isVideoActive = useCallback((videoId: string) => {
        return activeVideo?.id === videoId;
    }, [activeVideo]);

    // Get current playback rate
    const getPlaybackRate = useCallback(() => {
        return settings.playbackRate;
    }, [settings.playbackRate]);

    // Get current volume
    const getVolume = useCallback(() => {
        return settings.muted ? 0 : settings.volume;
    }, [settings.volume, settings.muted]);

    const value: VideoPlayerContextType = {
        settings,
        updateSettings,
        resetSettings,
        activeVideo,
        isMinimized,
        isPlaying,
        playVideo,
        pauseVideo,
        closeVideo,
        minimizeVideo,
        maximizeVideo,
        seekTo,
        updateProgress,
        showMiniPlayer,
        hideMiniPlayer,
        isVideoActive,
        getPlaybackRate,
        getVolume,
    };

    return (
        <VideoPlayerContext.Provider value={value}>
            {children}
            {mounted && <MiniPlayerPortal />}
        </VideoPlayerContext.Provider>
    );
}

export { VideoPlayerContext };
