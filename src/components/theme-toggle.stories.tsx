import type { Meta, StoryObj } from '@storybook/nextjs';
import { ThemeToggle } from './theme-toggle';

const meta = {
    title: 'Components/ThemeToggle',
    component: ThemeToggle,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <div className="p-8 bg-surface rounded-l">
            <ThemeToggle />
        </div>
    ),
};

export const WithDescription: Story = {
    render: () => (
        <div className="p-8 bg-surface rounded-l space-y-4 max-w-md">
            <div>
                <h3 className="text-title-large mb-2">Theme Settings</h3>
                <p className="text-body-medium text-on-surface-variant mb-4">
                    Choose your preferred color theme and contrast level. Changes apply immediately
                    and sync across all tabs.
                </p>
            </div>
            <ThemeToggle />
            <p className="text-label-small text-on-surface-variant">
                💡 Keyboard shortcut: Ctrl+Shift+L (or Cmd+Shift+L on Mac)
            </p>
        </div>
    ),
};
