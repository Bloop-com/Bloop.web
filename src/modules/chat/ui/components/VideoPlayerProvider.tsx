"use client";

/**
 * VideoPlayerProvider - Re-exports from video-player module
 * 
 * This file provides backward compatibility for existing imports.
 */

export {
    VideoPlayerProvider,
    VideoPlayerContext,
    useVideoPlayer,
} from './video-player';

export type {
    VideoPlayerSettings,
    ActiveVideo,
    VideoPlayerContextType,
} from './video-player';
