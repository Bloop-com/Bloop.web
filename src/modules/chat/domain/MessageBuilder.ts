/**
 * MessageBuilder - Fluent builder for creating Message objects
 * 
 * DDD Pattern: Builder for complex domain entity construction
 * Solves: DRY violation in useChatArea.ts (author object repeated 4 times)
 * 
 * Usage:
 * ```ts
 * const message = MessageBuilder.create(author)
 *   .withContent("Hello!")
 *   .withReplyTo(originalMessage)
 *   .build();
 * ```
 */

import type { Author, Message, GifData, Sticker, MessageId } from "./entity";

export interface ReplyToData {
    id: string;
    author: string;
    content: string;
    type?: 'text' | 'gif' | 'sticker' | 'image' | 'video' | 'audio' | 'document';
}

interface BuilderState {
    id: MessageId;
    author: Author;
    content: string;
    timestamp: string;
    reactions: [];
    attachments: [];
    gif?: GifData;
    sticker?: Sticker;
    replyTo?: ReplyToData;
}

export class MessageBuilder {
    private state: BuilderState;

    private constructor(author: Author) {
        this.state = {
            id: crypto.randomUUID() as MessageId,
            author,
            content: "",
            timestamp: new Date().toISOString(),
            reactions: [],
            attachments: [],
        };
    }

    /**
     * Create a new message builder with required author
     */
    static create(author: Author): MessageBuilder {
        return new MessageBuilder(author);
    }

    /**
     * Set text content
     */
    withContent(content: string): this {
        this.state.content = content;
        return this;
    }

    /**
     * Add GIF data (for GIF-only messages)
     */
    withGif(gif: GifData): this {
        this.state.gif = gif;
        return this;
    }

    /**
     * Add sticker data (for sticker-only messages)
     */
    withSticker(sticker: Sticker): this {
        this.state.sticker = sticker;
        return this;
    }

    /**
     * Set reply-to reference
     */
    withReplyTo(replyTo: ReplyToData): this {
        this.state.replyTo = {
            id: replyTo.id as MessageId,
            author: replyTo.author,
            content: replyTo.content,
            type: replyTo.type,
        };
        return this;
    }

    /**
     * Build the final Message object
     */
    build(): Message {
        return { ...this.state } as Message;
    }
}
