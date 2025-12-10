import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './button'

describe('Button', () => {
    it('renders correctly', () => {
        render(<Button>Click me</Button>)
        expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument()
    })

    it('renders all variants', () => {
        const { rerender } = render(<Button variant="filled">Filled</Button>)
        expect(screen.getByRole('button')).toBeInTheDocument()

        rerender(<Button variant="elevated">Elevated</Button>)
        expect(screen.getByRole('button')).toBeInTheDocument()

        rerender(<Button variant="tonal">Tonal</Button>)
        expect(screen.getByRole('button')).toBeInTheDocument()

        rerender(<Button variant="outlined">Outlined</Button>)
        expect(screen.getByRole('button')).toBeInTheDocument()

        rerender(<Button variant="text">Text</Button>)
        expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('handles click events', async () => {
        const handleClick = vi.fn()
        render(<Button onClick={handleClick}>Click me</Button>)

        await userEvent.click(screen.getByRole('button'))
        expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('shows loading state', () => {
        render(<Button loading>Loading</Button>)
        const button = screen.getByRole('button')
        expect(button).toBeDisabled()
        expect(screen.getByText('progress_activity')).toBeInTheDocument()
    })

    it('respects disabled prop', async () => {
        const handleClick = vi.fn()
        render(<Button disabled onClick={handleClick}>Disabled</Button>)

        const button = screen.getByRole('button')
        expect(button).toBeDisabled()

        await userEvent.click(button)
        expect(handleClick).not.toHaveBeenCalled()
    })

    it('renders full width variant', () => {
        render(<Button fullWidth>Full</Button>)
        const button = screen.getByRole('button')
        expect(button).toHaveClass('w-full')
    })

    it('supports custom className', () => {
        render(<Button className="custom-class">Custom</Button>)
        expect(screen.getByRole('button')).toHaveClass('custom-class')
    })
})
