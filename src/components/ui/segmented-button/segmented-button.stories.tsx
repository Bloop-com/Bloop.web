import type { Meta, StoryObj } from '@storybook/nextjs';
import { SegmentedButton } from './segmented-button';
import { useState } from 'react';

const meta = {
    title: 'Components/SegmentedButton',
    component: SegmentedButton,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
} satisfies Meta<typeof SegmentedButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SingleSelection: Story = {
    render: () => {
        const [value, setValue] = useState('1');
        return (
            <SegmentedButton value={value} type="single" onValueChange={setValue}>
                <SegmentedButton.Item value="1">Day</SegmentedButton.Item>
                <SegmentedButton.Item value="2">Week</SegmentedButton.Item>
                <SegmentedButton.Item value="3">Month</SegmentedButton.Item>
            </SegmentedButton>
        );
    },
};

export const MultipleSelection: Story = {
    render: () => {
        const [value, setValue] = useState(['1']);
        return (
            <SegmentedButton value={value} type="multiple" onValueChange={setValue}>
                <SegmentedButton.Item value="1">Bold</SegmentedButton.Item>
                <SegmentedButton.Item value="2">Italic</SegmentedButton.Item>
                <SegmentedButton.Item value="3">Underline</SegmentedButton.Item>
            </SegmentedButton>
        );
    },
};

export const CompactDensity: Story = {
    render: () => {
        const [value, setValue] = useState('1');
        return (
            <SegmentedButton value={value} density="compact" onValueChange={setValue}>
                <SegmentedButton.Item value="1">Small</SegmentedButton.Item>
                <SegmentedButton.Item value="2">Medium</SegmentedButton.Item>
                <SegmentedButton.Item value="3">Large</SegmentedButton.Item>
            </SegmentedButton>
        );
    },
};

export const WithIcons: Story = {
    render: () => {
        const [value, setValue] = useState('list');
        return (
            <SegmentedButton value={value} type="single" onValueChange={setValue}>
                <SegmentedButton.Item value="list">
                    <span className="material-symbols-rounded">list</span>
                </SegmentedButton.Item>
                <SegmentedButton.Item value="grid">
                    <span className="material-symbols-rounded">grid_view</span>
                </SegmentedButton.Item>
                <SegmentedButton.Item value="calendar">
                    <span className="material-symbols-rounded">calendar_month</span>
                </SegmentedButton.Item>
            </SegmentedButton>
        );
    },
};
