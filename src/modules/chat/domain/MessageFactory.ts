/**
 * MessageFactory - Factory for creating messages with pre-configured author context
 * 
 * DDD Pattern: Factory encapsulating entity creation logic
 * Solves: Author construction repeated in every handler
 * 
 * Usage:
 * ```ts
 * const factory = MessageFactory.withCurrentUser(user);
 * const message = factory.createTextMessage("Hello!");
 * const gifMessage = factory.createGifMessage(gifData);
 * ```
 */

import { MessageBuilder, type ReplyToData } from "./MessageBuilder";
import type { Author, Message, GifData, Sticker } from "./entity";

export interface CurrentUser {
    name: string;
    avatar: string;
    isOnline?: boolean;
}

export class MessageFactory {
    private author: Author;

    private constructor(user: CurrentUser) {
        this.author = {
            name: user.name,
            avatar: user.avatar,
            isOnline: user.isOnline ?? true,
        };
    }

    /**
     * Create a factory instance with the current user's author context
     */
    static withCurrentUser(user: CurrentUser): MessageFactory {
        return new MessageFactory(user);
    }

    /**
     * Create a text message
     */
    createTextMessage(content: string, replyTo?: ReplyToData): Message {
        const builder = MessageBuilder.create(this.author).withContent(content);

        if (replyTo) {
            builder.withReplyTo(replyTo);
        }

        return builder.build();
    }

    /**
     * Create a GIF message
     */
    createGifMessage(gif: GifData, replyTo?: ReplyToData): Message {
        const builder = MessageBuilder.create(this.author).withGif(gif);

        if (replyTo) {
            builder.withReplyTo(replyTo);
        }

        return builder.build();
    }

    /**
     * Create a sticker message
     */
    createStickerMessage(sticker: Sticker, replyTo?: ReplyToData): Message {
        const builder = MessageBuilder.create(this.author).withSticker(sticker);

        if (replyTo) {
            builder.withReplyTo(replyTo);
        }

        return builder.build();
    }

    /**
     * Get the pre-configured author
     */
    getAuthor(): Author {
        return { ...this.author };
    }
}
