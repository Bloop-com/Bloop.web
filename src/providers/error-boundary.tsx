/**
 * Error Boundary Component
 * 
 * Catches JavaScript errors anywhere in the component tree and displays
 * a fallback UI instead of crashing the entire application.
 * 
 * @example
 * ```tsx
 * <ErrorBoundary fallback={<ErrorFallback />}>
 *   <YourComponent />
 * </ErrorBoundary>
 * ```
 */

"use client";

import * as React from "react";

interface ErrorBoundaryProps {
    children: React.ReactNode;
    /** Custom fallback UI to show on error */
    fallback?: React.ReactNode;
    /** Callback when error is caught */
    onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

interface ErrorBoundaryState {
    hasError: boolean;
    error: Error | null;
}

export class ErrorBoundary extends React.Component<
    ErrorBoundaryProps,
    ErrorBoundaryState
> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        // Log error to console in development
        if (process.env.NODE_ENV === "development") {
            console.error("ErrorBoundary caught an error:", error, errorInfo);
        }

        // Call custom error handler if provided
        this.props.onError?.(error, errorInfo);

        // You can also log error to an error reporting service here
        // Example: Sentry.captureException(error, { contexts: { react: { componentStack: errorInfo.componentStack } } })
    }

    render() {
        if (this.state.hasError) {
            // Custom fallback UI
            if (this.props.fallback) {
                return this.props.fallback;
            }

            // Default fallback UI
            return (
                <div
                    className="flex flex-col items-center justify-center min-h-screen p-6 bg-error-container text-on-error-container"
                    role="alert"
                >
                    <div className="max-w-md text-center space-y-4">
                        <div className="text-display-small font-bold">⚠️ Oops!</div>
                        <h1 className="text-headline-medium">Something went wrong</h1>
                        <p className="text-body-large">
                            {process.env.NODE_ENV === "development" && this.state.error
                                ? this.state.error.message
                                : "We encountered an unexpected error. Please try refreshing the page."}
                        </p>
                        <div className="flex gap-4 justify-center pt-4">
                            <button
                                onClick={() => window.location.reload()}
                                className="px-6 py-3 bg-error text-on-error rounded-full font-medium hover:shadow-e1 transition-all"
                            >
                                Refresh Page
                            </button>
                            <button
                                onClick={() => this.setState({ hasError: false, error: null })}
                                className="px-6 py-3 bg-surface text-on-surface border border-outline rounded-full font-medium hover:bg-surface-variant transition-all"
                            >
                                Try Again
                            </button>
                        </div>
                        {process.env.NODE_ENV === "development" && this.state.error && (
                            <details className="mt-8 text-left text-body-small">
                                <summary className="cursor-pointer font-medium mb-2">
                                    Error Details (Development Only)
                                </summary>
                                <pre className="p-4 bg-surface-variant text-on-surface-variant rounded-m overflow-auto max-h-64">
                                    {this.state.error.stack}
                                </pre>
                            </details>
                        )}
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

/**
 * Hook to reset error boundary from child components
 */
export function useErrorBoundary() {
    const [error, setError] = React.useState<Error | null>(null);

    React.useEffect(() => {
        if (error) {
            throw error;
        }
    }, [error]);

    const showError = React.useCallback((error: Error) => {
        setError(error);
    }, []);

    const resetError = React.useCallback(() => {
        setError(null);
    }, []);

    return { showError, resetError };
}
