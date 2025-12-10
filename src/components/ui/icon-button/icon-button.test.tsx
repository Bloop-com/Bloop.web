import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { IconButton } from './icon-button'

describe('IconButton', () => {
    it('renders correctly', () => {
        render(
            <IconButton aria-label="Home">
                <span>home</span>
            </IconButton>
        )
        expect(screen.getByRole('button', { name: /home/i })).toBeInTheDocument()
    })

    it('renders all size variants', () => {
        const sizes = ['xs', 's', 'm', 'l', 'xl'] as const
        sizes.forEach(size => {
            const { unmount } = render(
                <IconButton size={size} aria-label="Test">
                    <span>icon</span>
                </IconButton>
            )
            expect(screen.getByRole('button')).toBeInTheDocument()
            unmount()
        })
    })

    it('handles toggle state', () => {
        const { rerender } = render(
            <IconButton selected={false} aria-label="Toggle">
                <span>icon</span>
            </IconButton>
        )

        let button = screen.getByRole('button')
        expect(button).toHaveAttribute('aria-pressed', 'false')

        rerender(
            <IconButton selected={true} aria-label="Toggle">
                <span>icon</span>
            </IconButton>
        )

        button = screen.getByRole('button')
        expect(button).toHaveAttribute('aria-pressed', 'true')
    })

    it('supports shape variants', () => {
        const { rerender } = render(
            <IconButton shape="round" aria-label="Round">
                <span>icon</span>
            </IconButton>
        )
        expect(screen.getByRole('button')).toHaveClass('rounded-full')

        rerender(
            <IconButton shape="square" aria-label="Square">
                <span>icon</span>
            </IconButton>
        )
        expect(screen.getByRole('button')).toHaveClass('rounded-2xl')
    })
})
