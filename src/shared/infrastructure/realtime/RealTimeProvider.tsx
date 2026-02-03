/**
 * Real-Time Provider
 * 
 * React Context for Dependency Injection of the real-time service.
 * Components consume the IRealTimeService interface, not the concrete adapter.
 * 
 * Usage:
 *   <RealTimeProvider>
 *     <App />
 *   </RealTimeProvider>
 * 
 *   // In any component:
 *   const realtime = useRealTimeService();
 *   realtime.emit('user:typing', { channelId, userId, isTyping: true });
 */

'use client';

import {
    createContext,
    useContext,
    useEffect,
    useState,
    useCallback,
    useMemo,
    type ReactNode,
} from 'react';

import type {
    IRealTimeService,
    ConnectionInfo,
} from './IRealTimeService';
import { NullRealTimeService } from './IRealTimeService';
import { SocketIOAdapter } from './SocketIOAdapter';
import { MockRealTimeAdapter } from './MockRealTimeAdapter';

// === CONTEXT ===

interface RealTimeContextValue {
    service: IRealTimeService;
    connectionInfo: ConnectionInfo;
    connect: (token?: string) => Promise<void>;
    disconnect: () => void;
    isConnected: boolean;
    /** True if using mock adapter in dev mode */
    isMockMode: boolean;
}

const RealTimeContext = createContext<RealTimeContextValue | null>(null);

// === PROVIDER PROPS ===

interface RealTimeProviderProps {
    children: ReactNode;
    /**
     * WebSocket server URL
     * @default process.env.NEXT_PUBLIC_WS_URL
     */
    url?: string;
    /**
     * Socket.IO path (if using custom path)
     */
    path?: string;
    /**
     * Auto-connect on mount
     * @default false
     */
    autoConnect?: boolean;
    /**
     * Auth token for connection
     */
    token?: string;
    /**
     * Force mock mode (overrides NEXT_PUBLIC_USE_MOCK_SOCKET)
     */
    useMock?: boolean;
}

// === PROVIDER COMPONENT ===

export function RealTimeProvider({
    children,
    url = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3001',
    path,
    autoConnect = false,
    token,
    useMock,
}: RealTimeProviderProps) {
    // ==========================================
    // 🚨 FORCE MOCK MODE - TEMPORARY FIX
    // Until backend WebSocket server is ready, always use mock
    // Remove this hardcode when backend is available
    // ==========================================
    const shouldForceMock = true; // TODO: Set to false when backend is ready

    // Determine if using mock mode
    const isMockMode = shouldForceMock || useMock || process.env.NEXT_PUBLIC_USE_MOCK_SOCKET === 'true';

    // Create service instance (singleton per provider)
    const service = useMemo(() => {
        // SSR safety: return null service on server
        if (typeof window === 'undefined') {
            return new NullRealTimeService();
        }

        // Use mock adapter in dev mode (or forced)
        if (isMockMode) {
            console.log('[RealTimeProvider] 🎭 Using MockRealTimeAdapter (mock mode forced)');
            return new MockRealTimeAdapter();
        }

        console.log('[RealTimeProvider] 🔌 Connecting to production WebSocket:', url);
        return new SocketIOAdapter({ url, path });
    }, [url, path, isMockMode]);

    // Track connection state
    const [connectionInfo, setConnectionInfo] = useState<ConnectionInfo>({
        state: 'disconnected',
    });

    // Connection handlers
    const connect = useCallback(
        async (authToken?: string) => {
            try {
                await service.connect(authToken || token);
            } catch (error) {
                console.error('[RealTimeProvider] Connection failed:', error);
                throw error;
            }
        },
        [service, token]
    );

    const disconnect = useCallback(() => {
        service.disconnect();
    }, [service]);

    // Subscribe to connection state changes
    useEffect(() => {
        const unsubscribe = service.onConnectionChange(setConnectionInfo);
        return unsubscribe;
    }, [service]);

    // Auto-connect on mount
    useEffect(() => {
        if (autoConnect && typeof window !== 'undefined') {
            connect().catch(() => {
                // Error already logged in connect()
            });
        }

        // Cleanup on unmount
        return () => {
            disconnect();
        };
    }, [autoConnect, connect, disconnect]);

    // Visibility change handler (reconnect on tab focus)
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (
                document.visibilityState === 'visible' &&
                connectionInfo.state === 'disconnected' &&
                autoConnect
            ) {
                connect().catch(() => { });
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [autoConnect, connect, connectionInfo.state]);

    const value = useMemo<RealTimeContextValue>(
        () => ({
            service,
            connectionInfo,
            connect,
            disconnect,
            isConnected: connectionInfo.state === 'connected',
            isMockMode,
        }),
        [service, connectionInfo, connect, disconnect, isMockMode]
    );

    return (
        <RealTimeContext.Provider value={value}>
            {children}
        </RealTimeContext.Provider>
    );
}

// === HOOKS ===

/**
 * Get the real-time service instance
 * @throws Error if used outside RealTimeProvider
 */
export function useRealTimeService(): IRealTimeService {
    const context = useContext(RealTimeContext);
    if (!context) {
        throw new Error('useRealTimeService must be used within RealTimeProvider');
    }
    return context.service;
}

/**
 * Get connection info and controls
 */
export function useRealTimeConnection() {
    const context = useContext(RealTimeContext);
    if (!context) {
        throw new Error('useRealTimeConnection must be used within RealTimeProvider');
    }
    return {
        connectionInfo: context.connectionInfo,
        isConnected: context.isConnected,
        connect: context.connect,
        disconnect: context.disconnect,
    };
}

/**
 * Subscribe to real-time events with automatic cleanup
 */
export function useRealTimeEvent<K extends keyof import('./IRealTimeService').RealTimeEventMap>(
    event: K,
    callback: (data: import('./IRealTimeService').RealTimeEventMap[K]) => void,
    enabled = true
) {
    const service = useRealTimeService();

    useEffect(() => {
        if (!enabled) return;

        const unsubscribe = service.on(event, callback);
        return unsubscribe;
    }, [service, event, callback, enabled]);
}
