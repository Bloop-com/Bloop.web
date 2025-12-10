import { describe, it, expect, vi } from 'vitest'
import { renderWithProviders, screen } from '@/test/utils'
import userEvent from '@testing-library/user-event'
import { ThemeProvider, useTheme } from './theme-provider'
import { renderHook, act } from '@testing-library/react'

describe('ThemeProvider', () => {
    it('provides default theme', () => {
        const { result } = renderHook(() => useTheme(), {
            wrapper: ThemeProvider,
        })

        expect(result.current.theme).toBeDefined()
        expect(['light', 'dark']).toContain(result.current.theme)
    })

    it('allows theme changes', () => {
        const { result } = renderHook(() => useTheme(), {
            wrapper: ({ children }) => (
                <ThemeProvider disableStoragePersistence>{children}</ThemeProvider>
            ),
        })

        act(() => {
            result.current.setTheme('dark')
        })

        expect(result.current.theme).toBe('dark')
    })

    it('toggles theme', () => {
        const { result } = renderHook(() => useTheme(), {
            wrapper: ({ children }) => (
                <ThemeProvider disableStoragePersistence>{children}</ThemeProvider>
            ),
        })

        const initialTheme = result.current.theme

        act(() => {
            result.current.toggleTheme()
        })

        expect(result.current.theme).not.toBe(initialTheme)
    })

    it('supports contrast levels', () => {
        const { result } = renderHook(() => useTheme(), {
            wrapper: ThemeProvider,
        })

        act(() => {
            result.current.setContrast('high')
        })

        expect(result.current.contrast).toBe('high')
    })
})
