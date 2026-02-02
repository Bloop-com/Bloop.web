/**
 * Video Player Constants
 */

import type { VideoPlayerSettings } from './types';

// Mini Player dimensions
export const MIN_WIDTH = 280;
export const MAX_WIDTH = 640;
export const DEFAULT_WIDTH = 360;

// Storage keys
export const STORAGE_KEY = 'bloop-video-player-settings';
export const POSITION_STORAGE_KEY = 'bloop-video-positions';

// Default settings
export const DEFAULT_SETTINGS: VideoPlayerSettings = {
    playbackRate: 1,
    volume: 1,
    muted: false,
    loop: false,
    autoplayNext: false,
    preferredQuality: 'auto',
    rememberPosition: true,
    theaterMode: false,
};

/**
 * Format time in mm:ss format
 */
export function formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}
