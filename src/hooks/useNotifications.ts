/**
 * Notification Hook - Centralized toast notification system
 * 
 * Uses Sonner toast library with Material Design 3 styling.
 * Provides helper functions for common notification types.
 * 
 * Usage:
 *   import { notify } from '@/hooks/useNotifications'
 *   
 *   notify.success('İşlem başarılı!')
 *   notify.copied() // Shows "Kopyalandı!" message
 *   notify.linkCopied() // Shows "Bağlantı kopyalandı!"
 */

import { toast } from 'sonner'
import { createElement } from 'react'

// Material Icon component for toast icons
const MaterialIcon = ({ name, className = '' }: { name: string; className?: string }) =>
    createElement('span', {
        className: `material-symbols-outlined ${className}`.trim(),
        style: { fontSize: '20px' }
    }, name)

// Icon factory for notifications
const icon = (name: string) => createElement(MaterialIcon, { name })

export const notify = {
    /**
     * Show a success toast
     */
    success: (message: string, description?: string) => {
        toast.success(message, {
            description,
            icon: icon('check_circle'),
        })
    },

    /**
     * Show an error toast
     */
    error: (message: string, description?: string) => {
        toast.error(message, {
            description,
            icon: icon('error'),
        })
    },

    /**
     * Show an info toast
     */
    info: (message: string, description?: string) => {
        toast.info(message, {
            description,
            icon: icon('info'),
        })
    },

    /**
     * Show a warning toast
     */
    warning: (message: string, description?: string) => {
        toast.warning(message, {
            description,
            icon: icon('warning'),
        })
    },

    /**
     * Show a "Copied!" toast - common action for clipboard operations
     */
    copied: (itemName?: string) => {
        toast.success(itemName ? `${itemName} kopyalandı!` : 'Kopyalandı!', {
            icon: icon('content_copy'),
            duration: 2000,
        })
    },

    /**
     * Show a "Link copied!" toast - for URL copy operations
     */
    linkCopied: () => {
        toast.success('Bağlantı kopyalandı!', {
            icon: icon('link'),
            duration: 2000,
        })
    },

    /**
     * Show a custom toast with full control
     */
    custom: (message: string, options?: Parameters<typeof toast>[1]) => {
        toast(message, options)
    },

    /**
     * Show a promise-based toast (loading -> success/error)
     */
    promise: <T,>(
        promise: Promise<T>,
        options: {
            loading: string
            success: string | ((data: T) => string)
            error: string | ((error: Error) => string)
        }
    ) => {
        return toast.promise(promise, options)
    },

    /**
     * Dismiss a specific toast or all toasts
     */
    dismiss: (toastId?: string | number) => {
        toast.dismiss(toastId)
    },
}

/**
 * Hook for accessing notifications in components
 * Returns the notify object with all notification methods
 */
export function useNotifications() {
    return { notify }
}

export default notify
