/**
 * Mock Real-Time Adapter
 * 
 * Development-only adapter that simulates WebSocket behavior.
 * Emits fake messages and typing events for testing virtualization,
 * stick-to-bottom, and typing indicators without a backend.
 * 
 * Toggle with: NEXT_PUBLIC_USE_MOCK_SOCKET=true
 */

import type {
    IRealTimeService,
    ConnectionInfo,
    ConnectionState,
    RealTimeEventMap,
    Unsubscribe,
} from './IRealTimeService';

// === MOCK CONFIGURATION ===

const MOCK_CONFIG = {
    /** Interval for fake incoming messages (ms) */
    messageInterval: 3000,
    /** Interval for typing indicator (ms) */
    typingInterval: 5000,
    /** How long typing indicator lasts (ms) */
    typingDuration: 2000,
    /** Simulated connection delay (ms) */
    connectionDelay: 500,
};

// === MOCK DATA ===

const BOT_USERS = [
    { id: 'bot-1', name: 'Assistant Bot', avatar: '🤖' },
    { id: 'bot-2', name: 'Test User', avatar: '🧪' },
    { id: 'bot-3', name: 'Mock Helper', avatar: '📦' },
];

const MOCK_MESSAGES = [
    'Hey there! This is a mock message to test virtualization.',
    'The quick brown fox jumps over the lazy dog. 🦊',
    'Testing the stick-to-bottom behavior with this message!',
    "Here's a longer message to test dynamic height rendering. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    'Short one.',
    '👋 Hello from the mock adapter!',
    'Did you know that react-virtuoso handles dynamic heights automatically? Pretty cool! 🚀',
    'This message tests how the list handles multiple lines of text when the content wraps to the next line and continues for a bit longer.',
    'Mock message #42 🎲',
    'The real-time infrastructure is working great in dev mode!',
];

// === MOCK ADAPTER IMPLEMENTATION ===

export class MockRealTimeAdapter implements IRealTimeService {
    private connectionInfo: ConnectionInfo = { state: 'disconnected' };
    private connectionListeners: Set<(info: ConnectionInfo) => void> = new Set();
    private eventListeners: Map<string, Set<(data: unknown) => void>> = new Map();

    private messageInterval: ReturnType<typeof setInterval> | null = null;
    private typingInterval: ReturnType<typeof setInterval> | null = null;
    private currentChannel: string | null = null;
    private messageCounter = 0;

    // === Connection Lifecycle ===

    async connect(): Promise<void> {
        this.updateConnectionState('connecting');

        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, MOCK_CONFIG.connectionDelay));

        this.updateConnectionState('connected');
        this.startMockEvents();

        console.log('[MockRealTimeAdapter] Connected in dev mode');
    }

    disconnect(): void {
        this.stopMockEvents();
        this.updateConnectionState('disconnected');
        console.log('[MockRealTimeAdapter] Disconnected');
    }

    getConnectionInfo(): ConnectionInfo {
        return this.connectionInfo;
    }

    // === Event Subscription ===

    on<K extends keyof RealTimeEventMap>(
        event: K,
        callback: (data: RealTimeEventMap[K]) => void
    ): Unsubscribe {
        const eventName = event as string;

        if (!this.eventListeners.has(eventName)) {
            this.eventListeners.set(eventName, new Set());
        }

        this.eventListeners.get(eventName)!.add(callback as (data: unknown) => void);

        return () => {
            this.eventListeners.get(eventName)?.delete(callback as (data: unknown) => void);
        };
    }

    onConnectionChange(callback: (info: ConnectionInfo) => void): Unsubscribe {
        this.connectionListeners.add(callback);
        callback(this.connectionInfo);

        return () => {
            this.connectionListeners.delete(callback);
        };
    }

    // === Event Publishing ===

    emit<K extends keyof RealTimeEventMap>(
        event: K,
        data: RealTimeEventMap[K]
    ): void {
        // Log outgoing events for debugging
        console.log(`[MockRealTimeAdapter] Emit: ${event}`, data);
    }

    // === Channel Management ===

    async joinChannel(channelId: string): Promise<void> {
        console.log(`[MockRealTimeAdapter] Joined channel: ${channelId}`);
        this.currentChannel = channelId;
    }

    leaveChannel(channelId: string): void {
        console.log(`[MockRealTimeAdapter] Left channel: ${channelId}`);
        if (this.currentChannel === channelId) {
            this.currentChannel = null;
        }
    }

    // === Private: Mock Event Generation ===

    private startMockEvents(): void {
        // Generate fake messages periodically
        this.messageInterval = setInterval(() => {
            this.emitMockMessage();
        }, MOCK_CONFIG.messageInterval);

        // Generate typing indicators periodically
        this.typingInterval = setInterval(() => {
            this.emitMockTyping();
        }, MOCK_CONFIG.typingInterval);
    }

    private stopMockEvents(): void {
        if (this.messageInterval) {
            clearInterval(this.messageInterval);
            this.messageInterval = null;
        }
        if (this.typingInterval) {
            clearInterval(this.typingInterval);
            this.typingInterval = null;
        }
    }

    private emitMockMessage(): void {
        if (!this.currentChannel) return;

        const bot = BOT_USERS[Math.floor(Math.random() * BOT_USERS.length)];
        const content = MOCK_MESSAGES[Math.floor(Math.random() * MOCK_MESSAGES.length)];
        this.messageCounter++;

        const message = {
            id: `mock-msg-${Date.now()}-${this.messageCounter}`,
            author: {
                name: bot.name,
                avatar: bot.avatar,
                isOnline: true,
            },
            content: `${content} (#${this.messageCounter})`,
            timestamp: new Date().toLocaleTimeString('tr-TR', {
                hour: '2-digit',
                minute: '2-digit',
            }),
            reactions: [],
        };

        this.dispatchEvent('message:new', {
            channelId: this.currentChannel,
            message,
        });
    }

    private emitMockTyping(): void {
        if (!this.currentChannel) return;

        const bot = BOT_USERS[Math.floor(Math.random() * BOT_USERS.length)];

        // Start typing
        this.dispatchEvent('user:typing', {
            channelId: this.currentChannel,
            userId: bot.id,
            isTyping: true,
        });

        // Stop typing after duration
        setTimeout(() => {
            if (this.currentChannel) {
                this.dispatchEvent('user:typing', {
                    channelId: this.currentChannel,
                    userId: bot.id,
                    isTyping: false,
                });
            }
        }, MOCK_CONFIG.typingDuration);
    }

    private dispatchEvent<K extends keyof RealTimeEventMap>(
        event: K,
        data: RealTimeEventMap[K]
    ): void {
        const listeners = this.eventListeners.get(event as string);
        if (listeners) {
            listeners.forEach((callback) => callback(data));
        }
    }

    // === Private: Connection State ===

    private updateConnectionState(state: ConnectionState): void {
        this.connectionInfo = { state };
        this.connectionListeners.forEach((cb) => cb(this.connectionInfo));
    }
}
