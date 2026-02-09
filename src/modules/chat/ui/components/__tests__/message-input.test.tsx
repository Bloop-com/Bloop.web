/**
 * MessageInput Keyboard Handler Tests
 * 
 * Focused tests for the keyboard behavior and stale closure fix (BUG-001).
 * Tests the ref pattern that ensures handleSend always uses latest state.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import * as React from 'react';

// ==========================================
// ISOLATED TEST FOR THE REF PATTERN FIX
// ==========================================
// This tests the pattern we implemented, not the full component

describe('Ref Pattern for Stale Closure Prevention (BUG-001)', () => {
    /**
     * This test verifies the pattern we used to fix the stale closure bug:
     * 
     * const handleSendRef = React.useRef(handleSend);
     * React.useEffect(() => {
     *     handleSendRef.current = handleSend;
     * });
     * 
     * const handleKeyDown = React.useCallback((e) => {
     *     handleSendRef.current(); // Always calls latest
     * }, []);
     */

    it('should always call the latest callback when using ref pattern', () => {
        const callLog: string[] = [];

        // Simulates the FIXED pattern we implemented
        function TestComponentWithRefPattern() {
            const [message, setMessage] = React.useState('initial');

            const handleSend = React.useCallback(() => {
                callLog.push(message); // Captures current message
            }, [message]);

            // REF PATTERN: Always holds latest handleSend
            const handleSendRef = React.useRef(handleSend);
            React.useEffect(() => {
                handleSendRef.current = handleSend;
            });

            // STABLE HANDLER: Empty deps, but uses ref
            const handleKeyDown = React.useCallback(() => {
                handleSendRef.current(); // ✅ Always calls latest
            }, []);

            return (
                <div>
                    <input
                        data-testid="input"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <span data-testid="message">{message}</span>
                </div>
            );
        }

        render(<TestComponentWithRefPattern />);

        const input = screen.getByTestId('input');

        // Initial send
        fireEvent.keyDown(input, { key: 'Enter' });
        expect(callLog).toEqual(['initial']);

        // Change message
        fireEvent.change(input, { target: { value: 'updated' } });

        // Send again - should use LATEST message, not stale "initial"
        fireEvent.keyDown(input, { key: 'Enter' });
        expect(callLog).toEqual(['initial', 'updated']);
    });

    it('should call STALE callback when NOT using ref pattern (the bug)', () => {
        const callLog: string[] = [];

        // Simulates the BUGGY pattern we had before
        function TestComponentWithStaleClosure() {
            const [message, setMessage] = React.useState('initial');

            const handleSend = React.useCallback(() => {
                callLog.push(message);
            }, [message]);

            // ❌ BUGGY: Empty deps captures stale handleSend
            const handleKeyDown = React.useCallback(() => {
                handleSend(); // This is STALE after message changes
            }, []); // eslint-disable-line react-hooks/exhaustive-deps

            return (
                <div>
                    <input
                        data-testid="input"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                </div>
            );
        }

        render(<TestComponentWithStaleClosure />);

        const input = screen.getByTestId('input');

        // Initial send
        fireEvent.keyDown(input, { key: 'Enter' });
        expect(callLog).toEqual(['initial']);

        // Change message
        fireEvent.change(input, { target: { value: 'updated' } });

        // Send again - BUG: still uses STALE "initial" message!
        fireEvent.keyDown(input, { key: 'Enter' });
        expect(callLog).toEqual(['initial', 'initial']); // ← BUG: second should be 'updated'
    });

    it('should prevent empty deps with direct function call (correct fix alternative)', () => {
        const callLog: string[] = [];

        function TestComponentWithProperDeps() {
            const [message, setMessage] = React.useState('initial');

            const handleSend = React.useCallback(() => {
                callLog.push(message);
            }, [message]);

            // ✅ FIXED: Proper dependency array
            const handleKeyDown = React.useCallback(() => {
                handleSend();
            }, [handleSend]); // Including handleSend in deps

            return (
                <div>
                    <input
                        data-testid="input"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                </div>
            );
        }

        render(<TestComponentWithProperDeps />);

        const input = screen.getByTestId('input');

        // Initial send
        fireEvent.keyDown(input, { key: 'Enter' });
        expect(callLog).toEqual(['initial']);

        // Change message
        fireEvent.change(input, { target: { value: 'updated' } });

        // Send again - should use LATEST message
        fireEvent.keyDown(input, { key: 'Enter' });
        expect(callLog).toEqual(['initial', 'updated']); // ✅ Correct
    });
});

describe('Enter Key vs Shift+Enter Behavior', () => {
    it('should distinguish between Enter and Shift+Enter', () => {
        const enterPressed = vi.fn();
        const shiftEnterPressed = vi.fn();

        function TestKeyboard() {
            const handleKeyDown = React.useCallback((e: React.KeyboardEvent) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    enterPressed();
                } else if (e.key === 'Enter' && e.shiftKey) {
                    shiftEnterPressed();
                }
            }, []);

            return <input data-testid="input" onKeyDown={handleKeyDown} />;
        }

        render(<TestKeyboard />);
        const input = screen.getByTestId('input');

        // Enter without Shift
        fireEvent.keyDown(input, { key: 'Enter', shiftKey: false });
        expect(enterPressed).toHaveBeenCalledTimes(1);
        expect(shiftEnterPressed).not.toHaveBeenCalled();

        // Enter with Shift
        fireEvent.keyDown(input, { key: 'Enter', shiftKey: true });
        expect(enterPressed).toHaveBeenCalledTimes(1); // Still 1
        expect(shiftEnterPressed).toHaveBeenCalledTimes(1);
    });
});
