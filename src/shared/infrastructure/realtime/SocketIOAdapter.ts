/**
 * Socket.IO Adapter
 * 
 * PHASE 8: HARD STOP - Socket connection is BLOCKED in mock mode.
 * 
 * Concrete implementation of IRealTimeService using Socket.IO client.
 * This is the "Infrastructure Layer" - it knows about the specific
 * technology, but the rest of the app doesn't.
 */

import { io, Socket } from 'socket.io-client';
import type {
    IRealTimeService,
    ConnectionInfo,
    ConnectionState,
    RealTimeEventMap,
    Unsubscribe,
} from './IRealTimeService';

interface SocketIOAdapterOptions {
    url: string;
    path?: string;
    autoConnect?: boolean;
    reconnectionAttempts?: number;
    reconnectionDelay?: number;
}

export class SocketIOAdapter implements IRealTimeService {
    // ==========================================
    // 🚨 LAZY SOCKET - MUST be null until connect()
    // NEVER initialize inline!
    // ==========================================
    private socket: Socket | null = null;
    private connectionInfo: ConnectionInfo = { state: 'disconnected' };
    private connectionListeners: Set<(info: ConnectionInfo) => void> = new Set();
    private options: SocketIOAdapterOptions;

    constructor(options: SocketIOAdapterOptions) {
        this.options = {
            autoConnect: false,
            reconnectionAttempts: 10,
            reconnectionDelay: 1000,
            ...options,
        };

        // 🚨 DO NOT call io() here - constructor must be side-effect free
    }

    // === Connection Lifecycle ===

    async connect(token?: string): Promise<void> {
        // ==========================================
        // 🚨 HARD STOP: Mock mode blocks ALL connections
        // This MUST be the FIRST check in connect()
        // ==========================================
        if (process.env.NEXT_PUBLIC_USE_MOCK_SOCKET === 'true') {
            console.log('[SocketIOAdapter] 🛑 Mock Mode: Connection blocked.');
            return Promise.resolve();
        }

        // If already connected, return early
        if (this.socket?.connected) {
            console.log('[SocketIOAdapter] Already connected');
            return Promise.resolve();
        }

        return new Promise((resolve, reject) => {
            this.updateConnectionState('connecting');

            // Lazy socket creation - ONLY happens here
            if (!this.socket) {
                console.log('[SocketIOAdapter] 🔌 Creating socket connection to:', this.options.url);
                this.socket = io(this.options.url, {
                    path: this.options.path,
                    autoConnect: false,
                    reconnectionAttempts: this.options.reconnectionAttempts,
                    reconnectionDelay: this.options.reconnectionDelay,
                    auth: token ? { token } : undefined,
                    transports: ['websocket', 'polling'],
                });

                this.setupEventHandlers(resolve, reject);
            }

            // Initiate connection
            this.socket.connect();
        });
    }

    private setupEventHandlers(resolve: () => void, reject: (error: Error) => void): void {
        if (!this.socket) return;

        this.socket.on('connect', () => {
            console.log('[SocketIOAdapter] ✅ Connected');
            this.updateConnectionState('connected');
            resolve();
        });

        this.socket.on('disconnect', (reason) => {
            console.log('[SocketIOAdapter] ❌ Disconnected:', reason);
            if (reason === 'io server disconnect') {
                this.updateConnectionState('disconnected');
            } else {
                this.updateConnectionState('reconnecting');
            }
        });

        this.socket.on('connect_error', (error) => {
            console.error('[SocketIOAdapter] Connection error:', error.message);
            this.updateConnectionState('error', error);
            if (!this.socket?.active) {
                reject(error);
            }
        });

        this.socket.io.on('reconnect', () => {
            console.log('[SocketIOAdapter] 🔄 Reconnected');
            this.updateConnectionState('connected');
        });

        this.socket.io.on('reconnect_attempt', (attemptNumber) => {
            console.log('[SocketIOAdapter] 🔄 Reconnect attempt:', attemptNumber);
            this.connectionInfo = {
                ...this.connectionInfo,
                state: 'reconnecting',
                reconnectAttempts: attemptNumber,
            };
            this.notifyConnectionListeners();
        });

        this.socket.io.on('reconnect_failed', () => {
            console.error('[SocketIOAdapter] ❌ Reconnection failed');
            this.updateConnectionState('error', new Error('Reconnection failed'));
        });

        this.socket.on('pong', (latency: number) => {
            this.connectionInfo = { ...this.connectionInfo, latency };
            this.notifyConnectionListeners();
        });
    }

    disconnect(): void {
        if (this.socket) {
            console.log('[SocketIOAdapter] Disconnecting...');
            this.socket.disconnect();
            this.socket = null;
            this.updateConnectionState('disconnected');
        }
    }

    getConnectionInfo(): ConnectionInfo {
        return this.connectionInfo;
    }

    // === Event Subscription ===

    on<K extends keyof RealTimeEventMap>(
        event: K,
        callback: (data: RealTimeEventMap[K]) => void
    ): Unsubscribe {
        if (!this.socket) {
            // Silent return in mock mode - don't spam console
            return () => { };
        }

        const eventName = event as string;
        this.socket.on(eventName, callback);

        return () => {
            this.socket?.off(eventName, callback);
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
        if (!this.socket?.connected) {
            // Silent return - don't spam console in mock mode
            return;
        }

        this.socket.emit(event as string, data);
    }

    // === Channel Management ===

    async joinChannel(channelId: string): Promise<void> {
        // Mock mode: silent success
        if (process.env.NEXT_PUBLIC_USE_MOCK_SOCKET === 'true') {
            return Promise.resolve();
        }

        return new Promise((resolve, reject) => {
            if (!this.socket?.connected) {
                reject(new Error('Not connected'));
                return;
            }

            this.socket.emit('channel:join', { channelId }, (response: { success: boolean; error?: string }) => {
                if (response.success) {
                    resolve();
                } else {
                    reject(new Error(response.error || 'Failed to join channel'));
                }
            });
        });
    }

    leaveChannel(channelId: string): void {
        // Mock mode: silent return
        if (process.env.NEXT_PUBLIC_USE_MOCK_SOCKET === 'true') {
            return;
        }

        if (this.socket?.connected) {
            this.socket.emit('channel:leave', { channelId });
        }
    }

    // === Private Helpers ===

    private updateConnectionState(state: ConnectionState, error?: Error): void {
        this.connectionInfo = {
            state,
            error,
            latency: state === 'connected' ? this.connectionInfo.latency : undefined,
            reconnectAttempts: state === 'reconnecting' ? this.connectionInfo.reconnectAttempts : undefined,
        };
        this.notifyConnectionListeners();
    }

    private notifyConnectionListeners(): void {
        this.connectionListeners.forEach((cb) => cb(this.connectionInfo));
    }
}
