# Contributing to M3 Component Library

Thank you for your interest in contributing to our Material Design 3 component library! This guide will help you get started.

## 📋 Component Implementation Checklist

Use this checklist when implementing a new component:

### Planning Phase
- [ ] Review M3 specification for the component
- [ ] Study reference implementations (Material Web, MUI)
- [ ] Design component API (props, variants, events)
- [ ] Create component issue on GitHub

### Development Phase
- [ ] Create component directory structure
- [ ] Implement base component with M3 tokens
- [ ] Add all required variants
- [ ] Add all interaction states (hover, focus, pressed, disabled)
- [ ] Implement keyboard navigation
- [ ] Add ARIA attributes
- [ ] Support dark mode
- [ ] Support high contrast mode
- [ ] Support RTL layout

### Testing Phase
- [ ] Write unit tests (>80% coverage)
- [ ] Write accessibility tests
- [ ] Test keyboard navigation
- [ ] Test screen reader compatibility
- [ ] Test in different browsers
- [ ] Test responsive behavior
- [ ] Test dark mode
- [ ] Visual regression testing

### Documentation Phase
- [ ] Create Storybook story
- [ ] Document all props with JSDoc
- [ ] Add usage examples
- [ ] Add accessibility notes
- [ ] Document known issues/limitations

### Review Phase
- [ ] Self-review code
- [ ] Run linter and fix issues
- [ ] Run type checker
- [ ] Create pull request
- [ ] Address review comments

## 🎨 Component Template

```typescript
"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * [ComponentName] - Material Design 3
 * 
 * [Brief description]
 * 
 * @example
 * ```tsx
 * <ComponentName variant="filled">
 *   Example
 * </ComponentName>
 * ```
 * 
 * @accessibility
 * - [Accessibility requirement 1]
 * - [Accessibility requirement 2]
 * 
 * @see https://m3.material.io/components/[component-name]
 */
export interface ComponentNameProps
    extends React.HTMLAttributes<HTMLElement> {
    /** Variant type */
    variant?: "filled" | "outlined" | "text";
    /** Disabled state */
    disabled?: boolean;
    /** Component content */
    children: React.ReactNode;
}

export const ComponentName = React.forwardRef<HTMLElement, ComponentNameProps>(
    ({ className, variant = "filled", disabled, children, ...props }, ref) => {
        
        // M3 base styles
        const base = `
            // Base styles using M3 tokens
        `;
        
        const variantStyles = {
            filled: "bg-primary text-on-primary",
            outlined: "border border-outline text-primary",
            text: "text-primary",
        };

        return (
            <element
                ref={ref}
                className={cn(
                    base,
                    variantStyles[variant],
                    disabled && "opacity-38 pointer-events-none",
                    className
                )}
                aria-disabled={disabled}
                {...props}
            >
                {children}
            </element>
        );
    }
);

ComponentName.displayName = "ComponentName";
```

## 🧪 Test Template

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ComponentName } from './component-name';

describe('ComponentName', () => {
    it('renders correctly', () => {
        render(<ComponentName>Test</ComponentName>);
        expect(screen.getByText('Test')).toBeInTheDocument();
    });

    it('applies variant styles', () => {
        render(<ComponentName variant="outlined">Test</ComponentName>);
        const element = screen.getByText('Test');
        expect(element).toHaveClass('border-outline');
    });

    it('handles disabled state', () => {
        render(<ComponentName disabled>Test</ComponentName>);
        const element = screen.getByText('Test');
        expect(element).toHaveAttribute('aria-disabled', 'true');
    });

    // Add more tests for:
    // - Keyboard navigation
    // - Accessibility
    // - All variants
    // - Edge cases
});
```

## 📖 Storybook Template

```typescript
import type { Meta, StoryObj } from '@storybook/react';
import { ComponentName } from './component-name';

const meta = {
    title: 'Components/ComponentName',
    component: ComponentName,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['filled', 'outlined', 'text'],
        },
    },
} satisfies Meta<typeof ComponentName>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {
    args: {
        variant: 'filled',
        children: 'Component',
    },
};

export const Outlined: Story = {
    args: {
        variant: 'outlined',
        children: 'Component',
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
        children: 'Component',
    },
};

// Add more stories for different states and variants
```

## 🚀 Getting Started

1. **Pick a component** from the [M3_ROADMAP.md](./M3_ROADMAP.md)
2. **Create an issue** describing what you'll implement
3. **Create a branch**: `feature/component-name`
4. **Implement** following the templates and checklist
5. **Test thoroughly**
6. **Create a pull request**

## 📏 Code Style

- Use TypeScript strict mode
- Use functional components with hooks
- Use `forwardRef` for components that wrap HTML elements
- Use M3 design tokens (no hard-coded values)
- Use Tailwind utilities with our custom M3 configuration
- Follow existing component patterns
- Add JSDoc comments for public APIs

## 🎯 M3 Token Usage

Always use design tokens from `tokens.css`:

```typescript
// ✅ Good
className="bg-primary text-on-primary rounded-l shadow-e2"

// ❌ Bad
className="bg-blue-500 text-white rounded-2xl shadow-lg"
```

## 🔍 Accessibility Requirements

Every component must:

- Be keyboard navigable
- Have proper ARIA attributes
- Support screen readers
- Have visible focus indicators
- Work in high contrast mode
- Support reduced motion preference

## 📦 Pull Request Guidelines

### PR Title Format
```
feat: Add [ComponentName] component
fix: Fix [ComponentName] accessibility issue
docs: Update [ComponentName] documentation
```

### PR Description Template
```markdown
## Description
Brief description of changes

## Component Checklist
- [ ] Implements M3 specification
- [ ] All variants implemented
- [ ] Tests written (>80% coverage)
- [ ] Storybook story created
- [ ] Accessibility tested
- [ ] Dark mode works
- [ ] Documentation complete

## Screenshots
[Add screenshots if applicable]

## Testing
- [ ] Tested in Chrome
- [ ] Tested in Firefox
- [ ] Tested in Safari
- [ ] Tested with screen reader
- [ ] Tested keyboard navigation

## Related Issues
Closes #[issue-number]
```

## 💬 Questions?

If you have questions:
- Check existing component implementations
- Read M3 specification
- Ask in pull request comments
- Create a discussion on GitHub

## 📄 License

By contributing, you agree that your contributions will be licensed under the project's license.

---

Thank you for contributing to our M3 component library! 🎉
