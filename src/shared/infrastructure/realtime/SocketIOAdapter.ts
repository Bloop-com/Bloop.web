/**
 * Socket.IO Adapter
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
    }

    // === Connection Lifecycle ===

    async connect(token?: string): Promise<void> {
        return new Promise((resolve, reject) => {
            this.updateConnectionState('connecting');

            this.socket = io(this.options.url, {
                path: this.options.path,
                autoConnect: false,
                reconnectionAttempts: this.options.reconnectionAttempts,
                reconnectionDelay: this.options.reconnectionDelay,
                auth: token ? { token } : undefined,
                transports: ['websocket', 'polling'],
            });

            // Connection event handlers
            this.socket.on('connect', () => {
                this.updateConnectionState('connected');
                resolve();
            });

            this.socket.on('disconnect', (reason) => {
                if (reason === 'io server disconnect') {
                    // Server-initiated disconnect, don't reconnect
                    this.updateConnectionState('disconnected');
                } else {
                    // Client-side disconnect or network issue
                    this.updateConnectionState('reconnecting');
                }
            });

            this.socket.on('connect_error', (error) => {
                this.updateConnectionState('error', error);
                if (!this.socket?.active) {
                    reject(error);
                }
            });

            this.socket.io.on('reconnect', () => {
                this.updateConnectionState('connected');
            });

            this.socket.io.on('reconnect_attempt', (attemptNumber) => {
                this.connectionInfo = {
                    ...this.connectionInfo,
                    state: 'reconnecting',
                    reconnectAttempts: attemptNumber,
                };
                this.notifyConnectionListeners();
            });

            this.socket.io.on('reconnect_failed', () => {
                this.updateConnectionState('error', new Error('Reconnection failed'));
            });

            // Ping for latency tracking
            this.socket.on('pong', (latency: number) => {
                this.connectionInfo = { ...this.connectionInfo, latency };
                this.notifyConnectionListeners();
            });

            // Initiate connection
            this.socket.connect();
        });
    }

    disconnect(): void {
        if (this.socket) {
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
            console.warn(`[SocketIOAdapter] Cannot subscribe to '${event}': not connected`);
            return () => { };
        }

        // Socket.IO uses string event names
        const eventName = event as string;
        this.socket.on(eventName, callback);

        return () => {
            this.socket?.off(eventName, callback);
        };
    }

    onConnectionChange(callback: (info: ConnectionInfo) => void): Unsubscribe {
        this.connectionListeners.add(callback);
        // Immediately call with current state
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
            console.warn(`[SocketIOAdapter] Cannot emit '${event}': not connected`);
            return;
        }

        this.socket.emit(event as string, data);
    }

    // === Channel Management ===

    async joinChannel(channelId: string): Promise<void> {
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
