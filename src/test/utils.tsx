import { render, RenderOptions } from '@testing-library/react'
import { ThemeProvider } from '@/providers'
import React from 'react'

/**
 * Custom render function that wraps components with necessary providers
 */
export function renderWithProviders(
    ui: React.ReactElement,
    options?: RenderOptions
) {
    return render(
        <ThemeProvider disableStoragePersistence>{ui}</ThemeProvider>,
        options
    )
}

/**
 * Wait for async updates
 */
export const waitFor = async (callback: () => void, timeout = 1000) => {
    const startTime = Date.now()

    while (Date.now() - startTime < timeout) {
        try {
            callback()
            return
        } catch (error) {
            await new Promise(resolve => setTimeout(resolve, 50))
        }
    }

    callback() // Final attempt
}

// Re-export everything from React Testing Library
export * from '@testing-library/react'
export { userEvent } from '@testing-library/user-event'
