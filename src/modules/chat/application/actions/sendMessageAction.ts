/**
 * Send Message Server Action
 * 
 * React 19 Server Action for sending chat messages.
 * Currently mocked with artificial delay for testing optimistic UI.
 * 
 * In production, this would call the Bloob.Services Chat API.
 */

'use server';

import { z } from 'zod';

// === VALIDATION SCHEMA ===

const sendMessageSchema = z.object({
    channelId: z.string().min(1, 'Channel ID is required'),
    content: z.string().min(1, 'Message cannot be empty').max(4000, 'Message too long'),
    replyToId: z.string().optional(),
});

export type SendMessageInput = z.infer<typeof sendMessageSchema>;

// === RESPONSE TYPES ===

export interface SendMessageResult {
    success: boolean;
    messageId?: string;
    error?: string;
    timestamp?: string;
}

// === SERVER ACTION ===

/**
 * Send a message to a channel
 * 
 * @param input - Message data
 * @returns Result with success status and message ID
 */
export async function sendMessageAction(
    input: SendMessageInput
): Promise<SendMessageResult> {
    // Validate input
    const validation = sendMessageSchema.safeParse(input);
    if (!validation.success) {
        return {
            success: false,
            error: validation.error.issues[0]?.message || 'Validation failed',
        };
    }

    const { channelId, content, replyToId } = validation.data;

    try {
        // === MOCK IMPLEMENTATION ===
        // Simulate network latency (1 second delay)
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Simulate occasional failures (5% chance)
        if (Math.random() < 0.05) {
            throw new Error('Network error: Failed to deliver message');
        }

        // Generate mock message ID
        const messageId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const timestamp = new Date().toISOString();

        console.log('[sendMessageAction] Message sent:', {
            messageId,
            channelId,
            content: content.substring(0, 50) + (content.length > 50 ? '...' : ''),
            replyToId,
        });

        return {
            success: true,
            messageId,
            timestamp,
        };

        // === PRODUCTION IMPLEMENTATION ===
        // const response = await fetch(`${process.env.CHAT_API_URL}/channels/${channelId}/messages`, {
        //   method: 'POST',
        //   headers: {
        //     'Content-Type': 'application/json',
        //     'Authorization': `Bearer ${await getAuthToken()}`,
        //   },
        //   body: JSON.stringify({ content, replyToId }),
        // });
        //
        // if (!response.ok) {
        //   throw new Error(`API error: ${response.status}`);
        // }
        //
        // const data = await response.json();
        // return { success: true, messageId: data.id, timestamp: data.createdAt };

    } catch (error) {
        console.error('[sendMessageAction] Error:', error);
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Failed to send message',
        };
    }
}
