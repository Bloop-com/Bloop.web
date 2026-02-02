/**
 * Real-Time Service Contract
 * 
 * Provider-agnostic interface for real-time communication.
 * Follows Dependency Inversion Principle (DIP): High-level modules
 * depend on abstractions, not concrete implementations.
 * 
 * Usage:
 *   - UI components consume this interface via RealTimeProvider
 *   - Swap Socket.io for Pusher/Ably without touching React code
 */

// === CONNECTION STATE ===

export type ConnectionState =
    | 'disconnected'
    | 'connecting'
    | 'connected'
    | 'reconnecting'
    | 'error';

export interface ConnectionInfo {
    state: ConnectionState;
    latency?: number;
    error?: Error;
    reconnectAttempts?: number;
}

// === EVENT TYPES ===

export type Unsubscribe = () => void;

export interface RealTimeEventMap {
    // Chat events
    'message:new': { channelId: string; message: unknown };
    'message:update': { channelId: string; messageId: string; content: string };
    'message:delete': { channelId: string; messageId: string };
    'message:reaction': { channelId: string; messageId: string; emoji: string; userId: string; action: 'add' | 'remove' };

    // Presence events
    'user:typing': { channelId: string; userId: string; isTyping: boolean };
    'user:presence': { userId: string; status: 'online' | 'idle' | 'dnd' | 'offline' };

    // Channel events
    'channel:join': { channelId: string; userId: string };
    'channel:leave': { channelId: string; userId: string };
}

// === SERVICE INTERFACE ===

export interface IRealTimeService {
    // === Connection Lifecycle ===

    /**
     * Establish connection to real-time server
     * @param token - Authentication token for the connection
     */
    connect(token?: string): Promise<void>;

    /**
     * Gracefully disconnect from server
     */
    disconnect(): void;

    /**
     * Get current connection state
     */
    getConnectionInfo(): ConnectionInfo;

    // === Event Subscription ===

    /**
     * Subscribe to a specific event type
     * @param event - Event name from RealTimeEventMap
     * @param callback - Handler function
     * @returns Unsubscribe function
     */
    on<K extends keyof RealTimeEventMap>(
        event: K,
        callback: (data: RealTimeEventMap[K]) => void
    ): Unsubscribe;

    /**
     * Subscribe to connection state changes
     */
    onConnectionChange(callback: (info: ConnectionInfo) => void): Unsubscribe;

    // === Event Publishing ===

    /**
     * Emit an event to the server
     * @param event - Event name
     * @param data - Payload
     */
    emit<K extends keyof RealTimeEventMap>(
        event: K,
        data: RealTimeEventMap[K]
    ): void;

    // === Channel Management ===

    /**
     * Join a channel to receive its events
     */
    joinChannel(channelId: string): Promise<void>;

    /**
     * Leave a channel
     */
    leaveChannel(channelId: string): void;
}

// === NULL IMPLEMENTATION (for SSR/testing) ===

export class NullRealTimeService implements IRealTimeService {
    async connect(): Promise<void> { }
    disconnect(): void { }

    getConnectionInfo(): ConnectionInfo {
        return { state: 'disconnected' };
    }

    on(): Unsubscribe {
        return () => { };
    }

    onConnectionChange(): Unsubscribe {
        return () => { };
    }

    emit(): void { }

    async joinChannel(): Promise<void> { }
    leaveChannel(): void { }
}
