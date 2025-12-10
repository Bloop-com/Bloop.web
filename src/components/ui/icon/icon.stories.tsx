import type { Meta, StoryObj } from '@storybook/nextjs';
import { Icon } from './icon';

const meta = {
    title: 'Components/Icon',
    component: Icon,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        size: {
            control: 'select',
            options: ['small', 'medium', 'large'],
        },
        fill: {
            control: 'boolean',
        },
    },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        name: 'home',
    },
};

export const Filled: Story = {
    args: {
        name: 'favorite',
        fill: true,
    },
};

export const Sizes: Story = {
    render: () => (
        <div className="flex gap-4 items-center">
            <Icon name="star" size="small" />
            <Icon name="star" size="medium" />
            <Icon name="star" size="large" />
        </div>
    ),
};

export const CommonIcons: Story = {
    render: () => (
        <div className="grid grid-cols-6 gap-4">
            <Icon name="home" />
            <Icon name="search" />
            <Icon name="settings" />
            <Icon name="favorite" fill />
            <Icon name="bookmark" fill />
            <Icon name="star" fill />
            <Icon name="add" />
            <Icon name="remove" />
            <Icon name="close" />
            <Icon name="check" />
            <Icon name="arrow_back" />
            <Icon name="arrow_forward" />
        </div>
    ),
};
