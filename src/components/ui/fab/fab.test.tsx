import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { FAB } from './fab'
import { FABContainer } from './fab-container'

describe('FAB', () => {
    it('renders correctly', () => {
        render(<FAB aria-label="Add"><span>add</span></FAB>)
        expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('renders size variants', () => {
        const { rerender } = render(<FAB size="small" aria-label="Add"><span>+</span></FAB>)
        expect(screen.getByRole('button')).toBeInTheDocument()

        rerender(<FAB size="medium" aria-label="Add"><span>+</span></FAB>)
        expect(screen.getByRole('button')).toBeInTheDocument()

        rerender(<FAB size="large" aria-label="Add"><span>+</span></FAB>)
        expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('renders extended variant', () => {
        render(<FAB variant="extended" aria-label="Create"><span>add</span>Create</FAB>)
        expect(screen.getByText('Create')).toBeInTheDocument()
    })
})

describe('FABContainer', () => {
    it('positions FAB correctly', () => {
        const { rerender } = render(
            <FABContainer position="bottom-right">
                <FAB aria-label="Add"><span>+</span></FAB>
            </FABContainer>
        )
        expect(screen.getByRole('button')).toBeInTheDocument()

        rerender(
            <FABContainer position="top-left">
                <FAB aria-label="Add"><span>+</span></FAB>
            </FABContainer>
        )
        expect(screen.getByRole('button')).toBeInTheDocument()
    })
})
