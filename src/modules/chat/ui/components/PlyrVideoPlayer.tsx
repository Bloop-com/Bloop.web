"use client";

import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import 'plyr/dist/plyr.css';
import './plyr-theme.css';

// Dynamic import for Plyr to avoid SSR issues
let PlyrClass: typeof import('plyr').default | null = null;

// Plyr options type
interface PlyrOptions {
    controls?: string[];
    settings?: string[];
    speed?: { selected: number; options: number[] };
    keyboard?: { focused: boolean; global: boolean };
    tooltips?: { controls: boolean; seek: boolean };
    invertTime?: boolean;
    toggleInvert?: boolean;
    hideControls?: boolean;
    resetOnEnd?: boolean;
    disableContextMenu?: boolean;
    loadSprite?: boolean;
    iconUrl?: string;
    blankVideo?: string;
    autoplay?: boolean;
    muted?: boolean;
    loop?: { active: boolean };
}

interface PlyrSource {
    type: 'video' | 'audio';
    sources: Array<{ src: string; type: string }>;
    poster?: string;
}

interface PlyrInstance {
    play: () => Promise<void>;
    pause: () => void;
    togglePlay: () => void;
    currentTime: number;
    duration: number;
    speed: number;
    volume: number;      // 🚨 FIX TYPE-001: Added to remove `any` cast
    muted: boolean;      // 🚨 FIX TYPE-001: Added to remove `any` cast
    source: PlyrSource;
    on: (event: string, callback: () => void) => void;
    destroy: () => void;
}

// Custom Plyr options for M3 styling
const defaultOptions: PlyrOptions = {
    controls: [
        'play-large',
        'play',
        'progress',
        'current-time',
        'duration',
        'mute',
        'volume',
        'settings',
        'pip',
        'fullscreen',
    ],
    settings: ['quality', 'speed'],
    speed: { selected: 1, options: [0.5, 0.75, 1, 1.25, 1.5, 2] },
    keyboard: { focused: true, global: false },
    tooltips: { controls: true, seek: true },
    invertTime: false,
    toggleInvert: false,
    hideControls: true,
    resetOnEnd: false,
    disableContextMenu: false,
    loadSprite: true,
    iconUrl: 'https://cdn.plyr.io/3.7.8/plyr.svg',
    blankVideo: 'https://cdn.plyr.io/static/blank.mp4',
};

export interface PlyrVideoPlayerRef {
    play: () => void;
    pause: () => void;
    togglePlay: () => void;
    getCurrentTime: () => number;
    setCurrentTime: (time: number) => void;
    getDuration: () => number;
    getPlyr: () => PlyrInstance | null;
}

interface PlyrVideoPlayerProps {
    src: string;
    poster?: string;
    className?: string;
    autoPlay?: boolean;
    muted?: boolean;
    loop?: boolean;
    onPlay?: () => void;
    onPause?: () => void;
    onEnded?: () => void;
    onTimeUpdate?: (currentTime: number) => void;
    onReady?: () => void;
    options?: Partial<PlyrOptions>;
}

export const PlyrVideoPlayer = forwardRef<PlyrVideoPlayerRef, PlyrVideoPlayerProps>(
    (
        {
            src,
            poster,
            className = '',
            autoPlay = false,
            muted = false,
            loop = false,
            onPlay,
            onPause,
            onEnded,
            onTimeUpdate,
            onReady,
            options = {},
        },
        ref
    ) => {
        const videoRef = useRef<HTMLVideoElement>(null);
        const playerRef = useRef<PlyrInstance | null>(null);
        const [isReady, setIsReady] = useState(false);

        // Get global video player settings
        let globalSettings: { playbackRate: number; volume: number; muted: boolean; loop: boolean } | null = null;
        let updateSettings: ((updates: Partial<{ playbackRate: number; volume: number; muted: boolean; loop: boolean }>) => void) | null = null;

        try {
            // Try to get VideoPlayer context if available
            const context = require('./VideoPlayerProvider');
            const videoPlayer = context.useVideoPlayer();
            globalSettings = videoPlayer.settings;
            updateSettings = videoPlayer.updateSettings;
        } catch {
            // Context not available, use local settings
        }

        // Initialize Plyr
        useEffect(() => {
            if (!videoRef.current) return;

            // Dynamically import Plyr (client-side only)
            import('plyr').then((PlyrModule) => {
                if (!videoRef.current) return;

                const Plyr = PlyrModule.default;

                const mergedOptions: PlyrOptions = {
                    ...defaultOptions,
                    ...options,
                    autoplay: autoPlay,
                    muted: globalSettings?.muted ?? muted,
                    loop: { active: globalSettings?.loop ?? loop },
                    speed: {
                        selected: globalSettings?.playbackRate ?? 1,
                        options: [0.5, 0.75, 1, 1.25, 1.5, 2]
                    },
                };

                const player = new Plyr(videoRef.current, mergedOptions) as unknown as PlyrInstance;
                playerRef.current = player;

                player.on('ready', () => {
                    setIsReady(true);
                    // Apply global settings on ready
                    if (globalSettings) {
                        player.speed = globalSettings.playbackRate;
                        player.volume = globalSettings.volume;
                        player.muted = globalSettings.muted;
                    }
                    onReady?.();
                });

                player.on('play', () => onPlay?.());
                player.on('pause', () => onPause?.());
                player.on('ended', () => onEnded?.());
                player.on('timeupdate', () => {
                    onTimeUpdate?.(player.currentTime);
                });

                // Sync speed changes back to global settings
                player.on('ratechange', () => {
                    if (updateSettings && player.speed !== globalSettings?.playbackRate) {
                        updateSettings({ playbackRate: player.speed });
                    }
                });

                // Sync volume changes back to global settings
                player.on('volumechange', () => {
                    if (updateSettings) {
                        const volume = player.volume;
                        const isMuted = player.muted;
                        if (volume !== globalSettings?.volume || isMuted !== globalSettings?.muted) {
                            updateSettings({ volume, muted: isMuted });
                        }
                    }
                });
            });

            return () => {
                playerRef.current?.destroy();
                playerRef.current = null;
            };
        }, []);

        // Update source when src changes
        useEffect(() => {
            if (playerRef.current && isReady) {
                playerRef.current.source = {
                    type: 'video',
                    sources: [{ src, type: 'video/mp4' }],
                    poster: poster,
                };
            }
        }, [src, poster, isReady]);

        // Expose methods via ref
        useImperativeHandle(ref, () => ({
            play: () => { playerRef.current?.play(); },
            pause: () => playerRef.current?.pause(),
            togglePlay: () => playerRef.current?.togglePlay(),
            getCurrentTime: () => playerRef.current?.currentTime || 0,
            setCurrentTime: (time: number) => {
                if (playerRef.current) {
                    playerRef.current.currentTime = time;
                }
            },
            getDuration: () => playerRef.current?.duration || 0,
            getPlyr: () => playerRef.current,
        }));

        return (
            <div className={`plyr-wrapper ${className}`}>
                <video
                    ref={videoRef}
                    playsInline
                    poster={poster}
                >
                    <source src={src} type="video/mp4" />
                </video>
            </div>
        );
    }
);

PlyrVideoPlayer.displayName = 'PlyrVideoPlayer';

export default PlyrVideoPlayer;
