/**
 * Real-Time Infrastructure Module
 * Real-Time Infrastructure - Barrel Export
 * 
 * Provides all real-time communication components following
 * the Dependency Inversion Principle.
 */

// Core contract (abstraction)
export * from './IRealTimeService';

// Implementations (adapters)
export { SocketIOAdapter } from './SocketIOAdapter';
export { MockRealTimeAdapter } from './MockRealTimeAdapter';

// React integration
export {
    RealTimeProvider,
    useRealTimeService,
    useRealTimeConnection,
    useRealTimeEvent,
} from './RealTimeProvider';

// Chat-specific hooks
export { useRealtimeChatSync, useTypingIndicator } from './useRealtimeChatSync';
