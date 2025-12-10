import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SegmentedButton } from './segmented-button'

describe('SegmentedButton', () => {
    it('renders single selection buttons', () => {
        render(
            <SegmentedButton value="1" type="single" onValueChange={vi.fn()}>
                <SegmentedButton.Item value="1">One</SegmentedButton.Item>
                <SegmentedButton.Item value="2">Two</SegmentedButton.Item>
            </SegmentedButton>
        )

        expect(screen.getByRole('radio', { name: /one/i })).toBeInTheDocument()
        expect(screen.getByRole('radio', { name: /two/i })).toBeInTheDocument()
    })

    it('renders multiple selection buttons', () => {
        render(
            <SegmentedButton value={['1']} type="multiple" onValueChange={vi.fn()}>
                <SegmentedButton.Item value="1">One</SegmentedButton.Item>
                <SegmentedButton.Item value="2">Two</SegmentedButton.Item>
            </SegmentedButton>
        )

        expect(screen.getByRole('checkbox', { name: /one/i })).toBeInTheDocument()
        expect(screen.getByRole('checkbox', { name: /two/i })).toBeInTheDocument()
    })

    it('handles selection changes', async () => {
        const handleChange = vi.fn()
        render(
            <SegmentedButton value="1" type="single" onValueChange={handleChange}>
                <SegmentedButton.Item value="1">One</SegmentedButton.Item>
                <SegmentedButton.Item value="2">Two</SegmentedButton.Item>
            </SegmentedButton>
        )

        await userEvent.click(screen.getByRole('radio', { name: /two/i }))
        expect(handleChange).toHaveBeenCalledWith('2')
    })

    it('renders density variants', () => {
        const { rerender } = render(
            <SegmentedButton value="1" density="normal" onValueChange={vi.fn()}>
                <SegmentedButton.Item value="1">One</SegmentedButton.Item>
            </SegmentedButton>
        )

        let button = screen.getByRole('radio')
        expect(button).toHaveClass('h-10')

        rerender(
            <SegmentedButton value="1" density="compact" onValueChange={vi.fn()}>
                <SegmentedButton.Item value="1">One</SegmentedButton.Item>
            </SegmentedButton>
        )

        button = screen.getByRole('radio')
        expect(button).toHaveClass('h-8')
    })
})
