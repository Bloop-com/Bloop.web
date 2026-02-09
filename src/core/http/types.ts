/**
 * Core HTTP Types
 * API response envelopes, pagination, and error structures
 */

// === PAGINATION ===

export interface CursorPagination {
    nextCursor: string | null;
    prevCursor: string | null;
    hasMore: boolean;
    total?: number;
}

// === RESPONSE ENVELOPES ===

export interface ApiResponse<T> {
    data: T;
    meta?: {
        pagination?: CursorPagination;
        timestamp?: string;
    };
}

export interface ApiError {
    code: string;
    message: string;
    details?: Record<string, string[]>;
    traceId?: string;
}

// === REQUEST TYPES ===

export interface PaginatedRequest {
    cursor?: string;
    limit?: number;
}

// === HTTP CLIENT TYPES ===

export interface HttpClientConfig {
    baseURL: string;
    timeout?: number;
    headers?: Record<string, string>;
}

export interface RequestConfig {
    headers?: Record<string, string>;
    params?: Record<string, string | number | boolean | undefined>;
    signal?: AbortSignal;
}

// === AUTH TYPES ===

export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
    tokenType: string;
}

export interface KeycloakTokenResponse {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    token_type: string;
    scope: string;
}
