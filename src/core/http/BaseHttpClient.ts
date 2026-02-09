/**
 * BaseHttpClient
 * Axios wrapper with auth interceptors and error handling
 */

import axios, { AxiosInstance, AxiosError, AxiosRequestConfig } from 'axios';
import type { ApiResponse, ApiError, HttpClientConfig, RequestConfig, AuthTokens } from './types';

export class BaseHttpClient {
    private client: AxiosInstance;
    private tokenGetter: (() => AuthTokens | null) | null = null;
    private tokenRefresher: (() => Promise<AuthTokens | null>) | null = null;

    constructor(config: HttpClientConfig) {
        this.client = axios.create({
            baseURL: config.baseURL,
            timeout: config.timeout ?? 30000,
            headers: {
                'Content-Type': 'application/json',
                ...config.headers,
            },
        });

        this.setupInterceptors();
    }

    // === AUTH CONFIGURATION ===

    setTokenGetter(getter: () => AuthTokens | null) {
        this.tokenGetter = getter;
    }

    setTokenRefresher(refresher: () => Promise<AuthTokens | null>) {
        this.tokenRefresher = refresher;
    }

    // === INTERCEPTORS ===

    private setupInterceptors() {
        // Request interceptor: Add auth token
        this.client.interceptors.request.use(
            (config) => {
                const tokens = this.tokenGetter?.();
                if (tokens?.accessToken) {
                    config.headers.Authorization = `Bearer ${tokens.accessToken}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        // Response interceptor: Handle 401 and refresh token
        this.client.interceptors.response.use(
            (response) => response,
            async (error: AxiosError) => {
                const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

                if (error.response?.status === 401 && !originalRequest._retry && this.tokenRefresher) {
                    originalRequest._retry = true;

                    try {
                        const newTokens = await this.tokenRefresher();
                        if (newTokens) {
                            originalRequest.headers = {
                                ...originalRequest.headers,
                                Authorization: `Bearer ${newTokens.accessToken}`,
                            };
                            return this.client(originalRequest);
                        }
                    } catch (refreshError) {
                        // Refresh failed, let the error propagate
                    }
                }

                return Promise.reject(this.transformError(error));
            }
        );
    }

    private transformError(error: AxiosError): ApiError {
        if (error.response?.data && typeof error.response.data === 'object') {
            const data = error.response.data as Record<string, unknown>;
            return {
                code: (data.code as string) || `HTTP_${error.response.status}`,
                message: (data.message as string) || error.message,
                details: data.details as Record<string, string[]>,
                traceId: (data.traceId as string) || error.response.headers['x-trace-id'],
            };
        }

        return {
            code: error.code || 'NETWORK_ERROR',
            message: error.message,
        };
    }

    // === HTTP METHODS ===

    async get<T>(url: string, config?: RequestConfig): Promise<ApiResponse<T>> {
        const response = await this.client.get<ApiResponse<T>>(url, {
            params: config?.params,
            headers: config?.headers,
            signal: config?.signal,
        });
        return response.data;
    }

    async post<T, D = unknown>(url: string, data?: D, config?: RequestConfig): Promise<ApiResponse<T>> {
        const response = await this.client.post<ApiResponse<T>>(url, data, {
            headers: config?.headers,
            signal: config?.signal,
        });
        return response.data;
    }

    async put<T, D = unknown>(url: string, data?: D, config?: RequestConfig): Promise<ApiResponse<T>> {
        const response = await this.client.put<ApiResponse<T>>(url, data, {
            headers: config?.headers,
            signal: config?.signal,
        });
        return response.data;
    }

    async patch<T, D = unknown>(url: string, data?: D, config?: RequestConfig): Promise<ApiResponse<T>> {
        const response = await this.client.patch<ApiResponse<T>>(url, data, {
            headers: config?.headers,
            signal: config?.signal,
        });
        return response.data;
    }

    async delete<T = void>(url: string, config?: RequestConfig): Promise<ApiResponse<T>> {
        const response = await this.client.delete<ApiResponse<T>>(url, {
            headers: config?.headers,
            signal: config?.signal,
        });
        return response.data;
    }

    // === FORM DATA (for file uploads) ===

    async postForm<T>(url: string, formData: FormData, config?: RequestConfig): Promise<ApiResponse<T>> {
        const response = await this.client.post<ApiResponse<T>>(url, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                ...config?.headers,
            },
            signal: config?.signal,
        });
        return response.data;
    }
}
