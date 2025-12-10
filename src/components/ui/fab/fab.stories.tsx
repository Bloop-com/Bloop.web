import type { Meta, StoryObj } from '@storybook/nextjs';
import { FAB } from '../fab';

const meta = {
    title: 'Components/FAB',
    component: FAB,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
} satisfies Meta<typeof FAB>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standard: Story = {
    args: {
        'aria-label': 'Add',
        children: <span className="material-symbols-rounded">add</span>,
    },
};

export const Extended: Story = {
    args: {
        variant: 'extended',
        'aria-label': 'Create',
        children: (
            <>
                <span className="material-symbols-rounded">add</span>
                Create
            </>
        ),
    },
};

export const InContainer: Story = {
    render: () => (
        <div className="relative w-96 h-96 border border-outline rounded-lg overflow-hidden bg-surface">
            <div className="absolute bottom-4 right-4">
                <FAB aria-label="Add">
                    <span className="material-symbols-rounded">add</span>
                </FAB>
            </div>
        </div>
    ),
};
