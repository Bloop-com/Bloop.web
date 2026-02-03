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

const messageTypeSchema = z.enum(['text', 'gif', 'sticker', 'image', 'file']).default('text');

const sendMessageSchema = z.object({
    channelId: z.string().min(1, 'Channel ID is required'),
    content: z.string().max(4000, 'Message too long'),
    replyToId: z.string().optional(),
    type: messageTypeSchema.optional(),
    metadata: z.record(z.string(), z.unknown()).optional(), // For GIF, Sticker, File metadata
});

export type SendMessageInput = z.infer<typeof sendMessageSchema>;

// === RESPONSE TYPES ===

export interface SendMessageResult {
    success: boolean;
    messageId?: string;
    error?: string;
    timestamp?: string;
}

// === HELPER: Generate Unique ID ===

function generateServerMessageId(): string {
    // Server-side unique ID generation
    // In production, this would come from the database
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 11);
    return `msg-${timestamp}-${random}`;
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

    const { channelId, content, replyToId, type = 'text', metadata } = validation.data;

    // For text messages, content is required
    // For media messages (gif, sticker, image, file), content can be empty
    if (type === 'text' && !content.trim()) {
        return {
            success: false,
            error: 'Message cannot be empty',
        };
    }

    try {
        // === MOCK IMPLEMENTATION ===
        // Simulate network latency (500ms-1s delay)
        const delay = 500 + Math.random() * 500;
        await new Promise((resolve) => setTimeout(resolve, delay));

        // Simulate occasional failures (3% chance)
        if (Math.random() < 0.03) {
            throw new Error('Network error: Failed to deliver message');
        }

        // Generate guaranteed unique message ID
        const messageId = generateServerMessageId();
        const timestamp = new Date().toISOString();

        console.log('[sendMessageAction] Message sent:', {
            messageId,
            channelId,
            type,
            content: content.substring(0, 50) + (content.length > 50 ? '...' : ''),
            replyToId,
            hasMetadata: !!metadata,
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
        //   body: JSON.stringify({ content, replyToId, type, metadata }),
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
