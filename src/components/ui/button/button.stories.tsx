import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';

const meta = {
    title: 'Components/Button',
    component: Button,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['filled', 'elevated', 'tonal', 'outlined', 'text'],
        },
        loading: { control: 'boolean' },
        fullWidth: { control: 'boolean' },
        disabled: { control: 'boolean' },
    },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {
    args: {
        variant: 'filled',
        children: 'Button',
    },
};

export const Elevated: Story = {
    args: {
        variant: 'elevated',
        children: 'Button',
    },
};

export const Tonal: Story = {
    args: {
        variant: 'tonal',
        children: 'Button',
    },
};

export const Outlined: Story = {
    args: {
        variant: 'outlined',
        children: 'Button',
    },
};

export const Text: Story = {
    args: {
        variant: 'text',
        children: 'Button',
    },
};

export const Loading: Story = {
    args: {
        variant: 'filled',
        loading: true,
        children: 'Loading...',
    },
};

export const FullWidth: Story = {
    args: {
        variant: 'filled',
        fullWidth: true,
        children: 'Full Width Button',
    },
};

export const Disabled: Story = {
    args: {
        variant: 'filled',
        disabled: true,
        children: 'Disabled',
    },
};
