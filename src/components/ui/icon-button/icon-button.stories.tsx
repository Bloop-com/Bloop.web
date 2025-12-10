import type { Meta, StoryObj } from '@storybook/react';
import { IconButton } from './icon-button';

const meta = {
    title: 'Components/IconButton',
    component: IconButton,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        size: {
            control: 'select',
            options: ['xs', 's', 'm', 'l', 'xl'],
        },
        shape: {
            control: 'select',
            options: ['round', 'square'],
        },
        variant: {
            control: 'select',
            options: ['standard', 'filled', 'tonal', 'outlined'],
        },
    },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standard: Story = {
    args: {
        'aria-label': 'Home',
        children: <span className="material-symbols-rounded">home</span>,
    },
};

export const Filled: Story = {
    args: {
        variant: 'filled',
        'aria-label': 'Add',
        children: <span className="material-symbols-rounded">add</span>,
    },
};

export const AllSizes: Story = {
    render: () => (
        <div className="flex gap-4 items-center">
            <IconButton size="xs" aria-label="Extra Small">
                <span className="material-symbols-rounded">star</span>
            </IconButton>
            <IconButton size="s" aria-label="Small">
                <span className="material-symbols-rounded">star</span>
            </IconButton>
            <IconButton size="m" aria-label="Medium">
                <span className="material-symbols-rounded">star</span>
            </IconButton>
            <IconButton size="l" aria-label="Large">
                <span className="material-symbols-rounded">star</span>
            </IconButton>
            <IconButton size="xl" aria-label="Extra Large">
                <span className="material-symbols-rounded">star</span>
            </IconButton>
        </div>
    ),
};
