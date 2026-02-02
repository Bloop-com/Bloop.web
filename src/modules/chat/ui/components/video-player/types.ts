/**
 * Video Player Types
 */

export interface VideoPlayerSettings {
    /** Playback speed (0.25 - 2) */
    playbackRate: number;
    /** Volume level (0 - 1) */
    volume: number;
    /** Whether audio is muted */
    muted: boolean;
    /** Whether to loop videos */
    loop: boolean;
    /** Whether to autoplay next video */
    autoplayNext: boolean;
    /** Preferred quality (auto, 1080p, 720p, 480p, 360p) */
    preferredQuality: 'auto' | '1080p' | '720p' | '480p' | '360p';
    /** Whether to remember position for videos */
    rememberPosition: boolean;
    /** Theater mode preference */
    theaterMode: boolean;
}

export interface ActiveVideo {
    id: string;
    url: string;
    name: string;
    currentTime: number;
    duration?: number;
    thumbnail?: string;
}

export interface VideoPlayerContextType {
    // Settings
    settings: VideoPlayerSettings;
    updateSettings: (updates: Partial<VideoPlayerSettings>) => void;
    resetSettings: () => void;

    // Active Video State
    activeVideo: ActiveVideo | null;
    isMinimized: boolean;
    isPlaying: boolean;

    // Actions
    playVideo: (video: ActiveVideo) => void;
    pauseVideo: () => void;
    closeVideo: () => void;
    minimizeVideo: () => void;
    maximizeVideo: () => void;
    seekTo: (time: number) => void;
    updateProgress: (time: number, duration: number) => void;

    // Mini Player specific
    showMiniPlayer: (video: ActiveVideo) => void;
    hideMiniPlayer: () => void;

    // Helpers
    isVideoActive: (videoId: string) => boolean;
    getPlaybackRate: () => number;
    getVolume: () => number;
}
