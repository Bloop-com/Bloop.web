import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Skeleton, SkeletonGroup } from './skeleton'

describe('Skeleton', () => {
    it('renders correctly', () => {
        render(<Skeleton />)
        expect(screen.getByRole('status')).toBeInTheDocument()
        expect(screen.getByText('Loading...')).toBeInTheDocument()
    })

    it('renders variants', () => {
        const { rerender } = render(<Skeleton variant="button" />)
        expect(screen.getByRole('status')).toHaveClass('h-10')

        rerender(<Skeleton variant="icon" />)
        expect(screen.getByRole('status')).toHaveClass('h-10', 'w-10')

        rerender(<Skeleton variant="text" />)
        expect(screen.getByRole('status')).toHaveClass('h-4')
    })

    it('supports custom className', () => {
        render(<Skeleton className="custom-class" />)
        expect(screen.getByRole('status')).toHaveClass('custom-class')
    })

    it('can disable animation', () => {
        render(<Skeleton animate={false} />)
        expect(screen.getByRole('status')).not.toHaveClass('animate-pulse')
    })
})

describe('SkeletonGroup', () => {
    it('renders multiple skeletons', () => {
        render(<SkeletonGroup count={3} />)
        const skeletons = screen.getAllByRole('status')
        expect(skeletons).toHaveLength(3)
    })
})
