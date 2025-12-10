import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Icon } from './icon'

describe('Icon', () => {
    it('renders correctly', () => {
        render(<Icon name="home" />)
        const icon = screen.getByText('home')
        expect(icon).toBeInTheDocument()
        expect(icon).toHaveClass('material-symbols-rounded')
    })

    it('applies custom className', () => {
        render(<Icon name="star" className="custom-class" />)
        expect(screen.getByText('star')).toHaveClass('custom-class')
    })

    it('renders with default size', () => {
        render(<Icon name="check" />)
        // Default size is medium (24px)
        expect(screen.getByText('check')).toBeInTheDocument()
    })

    it('renders with different variants', () => {
        const { rerender } = render(<Icon name="favorite" />)
        expect(screen.getByText('favorite')).toBeInTheDocument()

        rerender(<Icon name="bookmark" />)
        expect(screen.getByText('bookmark')).toBeInTheDocument()
    })
})
