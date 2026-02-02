/**
 * Video Player Components Index
 */

// Types
export type {
    VideoPlayerSettings,
    ActiveVideo,
    VideoPlayerContextType,
} from './types';

// Constants
export {
    DEFAULT_SETTINGS,
    MIN_WIDTH,
    MAX_WIDTH,
    DEFAULT_WIDTH,
    STORAGE_KEY,
    POSITION_STORAGE_KEY,
    formatTime,
} from './constants';

// Context and Provider
export {
    VideoPlayerContext,
    VideoPlayerProvider,
    useVideoPlayer,
} from './VideoPlayerContext';

// Components
export { MiniPlayerPortal } from './MiniPlayerPortal';

// Hooks
export { useMiniPlayerState } from './useMiniPlayerState';
