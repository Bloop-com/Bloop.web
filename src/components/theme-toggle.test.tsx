import { describe, it, expect } from 'vitest'
import { renderWithProviders, screen } from '@/test/utils'
import { ThemeToggle } from './theme-toggle'

describe('ThemeToggle', () => {
    it('renders correctly', () => {
        renderWithProviders(<ThemeToggle />)

        // Should render theme toggle button
        const buttons = screen.getAllByRole('button')
        expect(buttons.length).toBeGreaterThan(0)
    })

    it('has theme toggle button', () => {
        renderWithProviders(<ThemeToggle />)

        // Should have IconButton for theme
        const themeButton = screen.getByLabelText(/switch to/i)
        expect(themeButton).toBeInTheDocument()
    })

    it('has contrast buttons', () => {
        renderWithProviders(<ThemeToggle />)

        // Should have contrast buttons (N, M, H)
        expect(screen.getByLabelText(/normal contrast/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/medium contrast/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/high contrast/i)).toBeInTheDocument()
    })

    it('has ARIA live region', () => {
        renderWithProviders(<ThemeToggle />)

        const liveRegion = screen.getByRole('status')
        expect(liveRegion).toHaveAttribute('aria-live', 'polite')
    })
})
