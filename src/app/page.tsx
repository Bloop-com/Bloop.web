"use client";

import * as React from "react";
import { useTheme, useChannel } from "@/providers";
import {
  ChatArea,
  MemberSidebar,
  mockMessages as initialMockMessages,
  mockMembers,
  mockCurrentUser,
  type Message,
  type GifData,
  type Sticker,
  type Attachment,
  type AttachmentType,
} from "@/modules/chat";
import { type AttachedFile } from "@/modules/chat/ui/components/message-input";
import { useRecentEmojis } from "@/modules/chat/ui/hooks/useRecentEmojis";

export default function Home() {
  const { theme, setTheme } = useTheme();
  const { activeChannelId, channels } = useChannel();
  const [messageInput, setMessageInput] = React.useState("");
  const [messages, setMessages] = React.useState<Message[]>(initialMockMessages);
  const { recentEmojis, addRecentEmoji } = useRecentEmojis();

  // Discord-like UI works best with dark theme
  React.useEffect(() => {
    if (theme !== "dark") {
      setTheme("dark");
    }
  }, []);

  // Get active channel from context
  const activeChannel = channels.find((c) => c.id === activeChannelId) || channels[0];

  // Handle send message
  const handleSendMessage = (replyTo?: { id: string; author: string; content: string; type?: 'text' | 'gif' | 'sticker' | 'image' | 'video' | 'audio' | 'document' } | null) => {
    if (messageInput.trim()) {
      const newMessage: Message = {
        id: String(Date.now()),
        author: {
          name: mockCurrentUser.name,
          avatar: mockCurrentUser.avatar,
          isOnline: true
        },
        content: messageInput.trim(),
        timestamp: new Date().toLocaleTimeString("tr-TR", {
          hour: "2-digit",
          minute: "2-digit"
        }),
        replyTo: replyTo ?? undefined,
      };
      setMessages((prev) => [...prev, newMessage]);
      setMessageInput("");
    }
  };

  // Handle send GIF
  const handleSendGif = (gif: GifData, replyTo?: { id: string; author: string; content: string } | null) => {
    const newMessage: Message = {
      id: String(Date.now()),
      author: {
        name: mockCurrentUser.name,
        avatar: mockCurrentUser.avatar,
        isOnline: true
      },
      content: "",
      timestamp: new Date().toLocaleTimeString("tr-TR", {
        hour: "2-digit",
        minute: "2-digit"
      }),
      gif,
      replyTo: replyTo ?? undefined,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  // Handle send Sticker
  const handleSendSticker = (sticker: Sticker, replyTo?: { id: string; author: string; content: string } | null) => {
    const newMessage: Message = {
      id: String(Date.now()),
      author: {
        name: mockCurrentUser.name,
        avatar: mockCurrentUser.avatar,
        isOnline: true
      },
      content: "",
      timestamp: new Date().toLocaleTimeString("tr-TR", {
        hour: "2-digit",
        minute: "2-digit"
      }),
      sticker,
      replyTo: replyTo ?? undefined,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  // Handle send message with attachments
  const handleSendWithAttachments = (message: string, attachedFiles: AttachedFile[], replyTo?: { id: string; author: string; content: string } | null) => {
    // Convert AttachedFiles to Attachments with spoiler support
    // IMPORTANT: Create NEW blob URLs from File objects, don't reuse preview URLs
    // Preview URLs get revoked after send, so we need fresh URLs for the message
    const attachments: Attachment[] = attachedFiles.map((af, index) => ({
      id: `${Date.now()}-${index}`,
      name: af.name,
      url: URL.createObjectURL(af.file), // Always create fresh URL from File
      type: af.type,
      size: af.file.size,
      mimeType: af.file.type,
      file: af.file, // Store original File for downloads
      isSpoiler: af.isSpoiler,
      altText: af.altText,
    }));

    const newMessage: Message = {
      id: String(Date.now()),
      author: {
        name: mockCurrentUser.name,
        avatar: mockCurrentUser.avatar,
        isOnline: true
      },
      content: message,
      timestamp: new Date().toLocaleTimeString("tr-TR", {
        hour: "2-digit",
        minute: "2-digit"
      }),
      attachments,
      replyTo: replyTo ?? undefined,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  // Handle edit message
  const handleEditMessage = (messageId: string, newContent: string) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId
          ? { ...msg, content: newContent, isEdited: true }
          : msg
      )
    );
  };

  // Handle delete message
  const handleDeleteMessage = (messageId: string) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== messageId));
  };

  // Handle reaction toggle
  const handleReaction = (messageId: string, emoji: string) => {
    const currentUser = mockCurrentUser.name;

    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id !== messageId) return msg;

        const existingReactions = msg.reactions || [];
        const existingReaction = existingReactions.find((r) => r.emoji === emoji);

        if (existingReaction?.reactedByMe) {
          const newCount = existingReaction.count - 1;
          const newUsers = (existingReaction.users || []).filter(u => u !== currentUser);

          if (newCount <= 0) {
            return {
              ...msg,
              reactions: existingReactions.filter((r) => r.emoji !== emoji),
            };
          }
          return {
            ...msg,
            reactions: existingReactions.map((r) =>
              r.emoji === emoji
                ? { ...r, count: newCount, reactedByMe: false, users: newUsers }
                : r
            ),
          };
        } else if (existingReaction) {
          const newUsers = [...(existingReaction.users || []), currentUser];
          return {
            ...msg,
            reactions: existingReactions.map((r) =>
              r.emoji === emoji
                ? { ...r, count: r.count + 1, reactedByMe: true, users: newUsers }
                : r
            ),
          };
        } else {
          return {
            ...msg,
            reactions: [...existingReactions, { emoji, count: 1, reactedByMe: true, users: [currentUser] }],
          };
        }
      })
    );

    addRecentEmoji(emoji);
  };

  return (
    <div className="h-full flex bg-surface-container-lowest overflow-hidden">

      {/* Main Chat Area */}
      <ChatArea
        channel={activeChannel}
        messages={messages}
        messageInput={messageInput}
        currentUsername={mockCurrentUser.name}
        recentEmojis={recentEmojis}
        onMessageInputChange={setMessageInput}
        onSendMessage={handleSendMessage}
        onSendGif={handleSendGif}
        onSendSticker={handleSendSticker}
        onEditMessage={handleEditMessage}
        onDeleteMessage={handleDeleteMessage}
        onReactMessage={handleReaction}
        onSendWithAttachments={handleSendWithAttachments}
      />

      {/* Members Sidebar - Right */}
      <MemberSidebar members={mockMembers} />
    </div>
  );
}
