import type { Meta, StoryObj } from '@storybook/nextjs';
import { Skeleton, SkeletonGroup } from './skeleton';

const meta = {
    title: 'Components/Skeleton',
    component: Skeleton,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Button: Story = {
    args: {
        variant: 'button',
    },
};

export const Icon: Story = {
    args: {
        variant: 'icon',
    },
};

export const Text: Story = {
    args: {
        variant: 'text',
        className: 'w-64',
    },
};

export const Avatar: Story = {
    args: {
        variant: 'avatar',
    },
};

export const Card: Story = {
    args: {
        variant: 'card',
        className: 'w-80',
    },
};

export const Group: Story = {
    render: () => (
        <div className="w-80 space-y-4">
            <Skeleton variant="avatar" />
            <SkeletonGroup count={3} variant="text" />
            <Skeleton variant="card" className="h-48" />
        </div>
    ),
};

export const LoadingCard: Story = {
    render: () => (
        <div className="w-96 p-6 border border-outline rounded-l bg-surface">
            <div className="flex gap-4 mb-4">
                <Skeleton variant="avatar" />
                <div className="flex-1 space-y-2">
                    <Skeleton variant="text" className="w-32" />
                    <Skeleton variant="text" className="w-24" />
                </div>
            </div>
            <SkeletonGroup count={4} variant="text" gap={2} />
        </div>
    ),
};
