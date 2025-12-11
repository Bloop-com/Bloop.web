"use client";

import * as React from "react";
import { useTheme } from "@/providers";
import { motion, AnimatePresence } from "framer-motion";
import {
    Avatar,
    AvatarFallback,
    Input,
    Popover,
    PopoverContent,
    PopoverTrigger,
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    ScrollArea,
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import {
    m3Transitions,
    slideLeftExitVariants,
    m3HoverTap,
    primaryFlashAnimation,
    M3_DURATION
} from "@/lib/motion";
import { Icons } from "./material-icon";
import type { Message as MessageType } from "./types";

interface MessageItemProps {
    message: MessageType;
    isFirstInGroup?: boolean;
    isOwnMessage?: boolean;
    recentEmojis?: string[];
    onEdit?: (messageId: string, newContent: string) => void;
    onDelete?: (messageId: string) => void;
    onReact?: (messageId: string, emoji: string) => void;
}

export function MessageItem({
    message,
    isFirstInGroup = true,
    isOwnMessage = false,
    recentEmojis = ["👍", "❤️", "😂"],
    onEdit,
    onDelete,
    onReact,
}: MessageItemProps) {
    const [isEditing, setIsEditing] = React.useState(false);
    const [editContent, setEditContent] = React.useState(message.content);
    const [showEmojiPicker, setShowEmojiPicker] = React.useState(false);
    const [showMoreMenu, setShowMoreMenu] = React.useState(false);
    const [justEdited, setJustEdited] = React.useState(false);
    const [isHovered, setIsHovered] = React.useState(false);

    // Action bar should stay visible if hovered OR if any menu is open
    const isActionBarVisible = isHovered || showEmojiPicker || showMoreMenu;

    // Sync edit content when message changes
    React.useEffect(() => {
        setEditContent(message.content);
    }, [message.content]);

    const handleSaveEdit = () => {
        if (editContent.trim() && editContent !== message.content) {
            onEdit?.(message.id, editContent.trim());
            setJustEdited(true);
            setTimeout(() => setJustEdited(false), M3_DURATION.long4 * 1000);
        }
        setIsEditing(false);
    };

    const handleCancelEdit = () => {
        setEditContent(message.content);
        setIsEditing(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Escape") {
            handleCancelEdit();
        } else if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSaveEdit();
        }
    };

    const handleDelete = () => {
        onDelete?.(message.id);
    };

    return (
        <motion.div
            variants={slideLeftExitVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
            className={cn(
                "group relative px-4 py-2 transition-colors duration-150 will-change-transform",
                isFirstInGroup && "mt-4",
                isEditing && "!bg-surface-container-high/60 border-l-2 border-l-primary",
                isHovered && "!bg-surface-container-high/60"
            )}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Edit flash overlay - M3 Expressive */}
            <motion.div
                className="absolute inset-0 pointer-events-none rounded-md"
                animate={justEdited ? primaryFlashAnimation : { backgroundColor: "transparent" }}
                transition={{ duration: M3_DURATION.long2, ease: [0.05, 0.7, 0.1, 1] }}
            />

            <div className="flex gap-4">
                {/* Avatar - only show for first message in group */}
                <div className="w-10 flex-shrink-0">
                    {isFirstInGroup && (
                        <motion.div
                            className="relative"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={m3Transitions.expressiveSpring}
                        >
                            <Avatar className="w-10 h-10 ring-2 ring-surface-container-low">
                                <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                                    {message.author.avatar}
                                </AvatarFallback>
                            </Avatar>
                            {message.author.isOnline && (
                                <motion.div
                                    className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-surface-container-low"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ ...m3Transitions.bouncySpring, delay: 0.1 }}
                                />
                            )}
                        </motion.div>
                    )}
                </div>

                <div className="flex-1 min-w-0">
                    {/* Header - only for first message */}
                    {isFirstInGroup && (
                        <div className="flex items-baseline gap-2 mb-0.5">
                            <span className="font-semibold text-on-surface hover:underline cursor-pointer">
                                {message.author.name}
                            </span>
                            <span className="text-xs text-on-surface-variant">{message.timestamp}</span>
                        </div>
                    )}

                    {/* Edit Mode with M3 animation */}
                    <AnimatePresence mode="wait">
                        {isEditing ? (
                            <motion.div
                                key="editing"
                                initial={{ opacity: 0, height: 0, y: -10 }}
                                animate={{ opacity: 1, height: "auto", y: 0 }}
                                exit={{ opacity: 0, height: 0, y: -10 }}
                                transition={m3Transitions.emphasizedDecelerate}
                            >
                                <EditMode
                                    content={editContent}
                                    onChange={setEditContent}
                                    onSave={handleSaveEdit}
                                    onCancel={handleCancelEdit}
                                    onKeyDown={handleKeyDown}
                                />
                            </motion.div>
                        ) : (
                            message.content && (
                                <motion.p
                                    key="content"
                                    className="text-on-surface leading-relaxed"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={m3Transitions.standard}
                                >
                                    {message.content}
                                    {message.isEdited && (
                                        <motion.span
                                            className="text-xs text-on-surface-variant ml-1"
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={m3Transitions.expressiveSpring}
                                        >
                                            (düzenlendi)
                                        </motion.span>
                                    )}
                                </motion.p>
                            )
                        )}
                    </AnimatePresence>

                    {/* Image - Always visible (below edit input when editing) */}
                    {message.image && (
                        <motion.div
                            className="mt-2 max-w-lg"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ ...m3Transitions.emphasizedDecelerate, delay: 0.1 }}
                        >
                            <div className="relative bg-surface-container rounded-xl overflow-hidden shadow-e1 group/img cursor-pointer">
                                <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-primary/20 to-tertiary/20">
                                    <div className="text-center">
                                        <span className="text-4xl">🖥️</span>
                                        <p className="text-sm text-on-surface-variant mt-2">RTX 5090 - 24GB GDDR7</p>
                                    </div>
                                </div>
                                <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/10 transition-colors" />
                            </div>
                        </motion.div>
                    )}

                    {/* Reactions - Hide when editing */}
                    {message.reactions && message.reactions.length > 0 && !isEditing && (
                        <MessageReactions
                            reactions={message.reactions}
                            onReact={(emoji) => onReact?.(message.id, emoji)}
                        />
                    )}
                </div>
            </div>

            {/* Message Actions Bar - show on hover, hide when editing */}
            {!isEditing && (
                <MessageActionsBar
                    isOwnMessage={isOwnMessage}
                    isVisible={isActionBarVisible}
                    recentEmojis={recentEmojis}
                    onEdit={() => setIsEditing(true)}
                    onDelete={handleDelete}
                    onReact={(emoji) => onReact?.(message.id, emoji)}
                    showEmojiPicker={showEmojiPicker}
                    setShowEmojiPicker={setShowEmojiPicker}
                    showMoreMenu={showMoreMenu}
                    setShowMoreMenu={setShowMoreMenu}
                />
            )}
        </motion.div>
    );
}

// Edit Mode Component
interface EditModeProps {
    content: string;
    onChange: (value: string) => void;
    onSave: () => void;
    onCancel: () => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
}

function EditMode({ content, onChange, onSave, onCancel, onKeyDown }: EditModeProps) {
    return (
        <div className="mt-2 mb-2 space-y-1">
            <div className="relative flex items-center">
                <Input
                    value={content}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={onKeyDown}
                    className="pr-10 bg-surface-container border-outline-variant/50 focus-visible:ring-primary"
                    autoFocus
                />
                <motion.button
                    className="absolute right-2 flex items-center justify-center text-on-surface-variant hover:text-on-surface"
                    {...m3HoverTap.expressive}
                    onClick={() => { }}
                >
                    <Icons.EmojiEmotions className="text-lg" />
                </motion.button>
            </div>
            <p className="text-xs text-on-surface-variant">
                <button onClick={onCancel} className="text-primary hover:underline">çıkmak</button>
                {" için esc • "}
                <button onClick={onSave} className="text-primary hover:underline">kaydetmek</button>
                {" için enter"}
            </p>
        </div>
    );
}

// Reactions Component
interface MessageReactionsProps {
    reactions: { emoji: string; count: number; reactedByMe?: boolean; users?: string[] }[];
    onReact?: (emoji: string) => void;
}

function MessageReactions({ reactions, onReact }: MessageReactionsProps) {
    return (
        <motion.div
            className="flex flex-wrap gap-1 mt-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={m3Transitions.emphasizedDecelerate}
        >
            <TooltipProvider delayDuration={300}>
                {reactions.map((reaction, i) => {
                    const tooltipText = reaction.users && reaction.users.length > 0
                        ? `${reaction.users.join(" ve ")} ${reaction.emoji} ile tepki verdi`
                        : `${reaction.emoji} ile tepki verildi`;

                    return (
                        <Tooltip key={i}>
                            <TooltipTrigger asChild>
                                <motion.button
                                    onClick={() => onReact?.(reaction.emoji)}
                                    className={cn(
                                        "flex items-center gap-1 px-2 py-0.5 rounded-full border transition-colors",
                                        reaction.reactedByMe
                                            ? "bg-primary/20 border-primary/50 text-primary"
                                            : "bg-surface-container hover:bg-surface-container-high border-outline-variant/50"
                                    )}
                                    {...m3HoverTap.bouncy}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ ...m3Transitions.expressiveSpring, delay: i * 0.03 }}
                                >
                                    <span>{reaction.emoji}</span>
                                    <span className={cn(
                                        "text-xs",
                                        reaction.reactedByMe ? "text-primary" : "text-on-surface-variant"
                                    )}>{reaction.count}</span>
                                </motion.button>
                            </TooltipTrigger>
                            <TooltipContent
                                side="top"
                                className="bg-surface-container-highest text-on-surface border-outline-variant/50 shadow-e2"
                            >
                                <div className="flex items-center gap-2">
                                    <span className="text-xl">{reaction.emoji}</span>
                                    <span className="text-sm">{tooltipText}</span>
                                </div>
                            </TooltipContent>
                        </Tooltip>
                    );
                })}
            </TooltipProvider>
            <motion.button
                className="w-7 h-7 rounded-full bg-surface-container hover:bg-surface-container-high border border-outline-variant/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                {...m3HoverTap.expressive}
            >
                <Icons.EmojiEmotions className="text-sm text-on-surface-variant" />
            </motion.button>
        </motion.div>
    );
}

// Actions Bar Component
interface MessageActionsBarProps {
    isOwnMessage: boolean;
    isVisible: boolean;
    recentEmojis?: string[];
    onEdit: () => void;
    onDelete: () => void;
    onReact?: (emoji: string) => void;
    showEmojiPicker: boolean;
    setShowEmojiPicker: (show: boolean) => void;
    showMoreMenu: boolean;
    setShowMoreMenu: (show: boolean) => void;
}

function MessageActionsBar({ isOwnMessage, isVisible, recentEmojis = ["👍", "❤️", "😂"], onEdit, onDelete, onReact, showEmojiPicker, setShowEmojiPicker, showMoreMenu, setShowMoreMenu }: MessageActionsBarProps) {
    return (
        <div
            className={cn(
                "absolute -top-4 right-4 z-20 transition-all duration-150",
                isVisible ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-1"
            )}
        >
            <div className="flex bg-surface-container-high rounded-lg shadow-e2 border border-outline-variant/30 overflow-hidden">
                {/* Recent Reactions */}
                {recentEmojis.map((emoji, i) => (
                    <ActionButton key={i} onClick={() => onReact?.(emoji)}>
                        {emoji}
                    </ActionButton>
                ))}

                {/* Emoji Picker */}
                <EmojiPickerButton
                    open={showEmojiPicker}
                    onOpenChange={setShowEmojiPicker}
                    onSelect={(emoji) => onReact?.(emoji)}
                />

                {/* Edit Button (only for own messages) */}
                {isOwnMessage && (
                    <ActionButton onClick={onEdit} title="Mesajı Düzenle">
                        <Icons.Edit className="text-lg" />
                    </ActionButton>
                )}

                {/* Forward Button */}
                <ActionButton onClick={() => console.log("Forward")} title="İlet">
                    <Icons.Forward className="text-lg" />
                </ActionButton>

                {/* More Options */}
                <MoreOptionsMenu
                    isOwnMessage={isOwnMessage}
                    recentEmojis={recentEmojis}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onReact={onReact}
                    open={showMoreMenu}
                    onOpenChange={setShowMoreMenu}
                />
            </div>
        </div>
    );
}

// Action Button Component with M3 Expressive hover
function ActionButton({
    children,
    onClick,
    title
}: {
    children: React.ReactNode;
    onClick?: () => void;
    title?: string;
}) {
    return (
        <motion.button
            onClick={onClick}
            title={title}
            className="w-8 h-8 flex items-center justify-center hover:bg-surface-container-highest transition-colors text-on-surface-variant hover:text-on-surface"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            transition={m3Transitions.expressiveSpring}
        >
            {children}
        </motion.button>
    );
}

// Emoji Picker Popover
function EmojiPickerButton({ open, onOpenChange, onSelect }: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSelect?: (emoji: string) => void;
}) {
    const { theme } = useTheme();
    // Dynamically import EmojiPicker to avoid SSR issues
    const [EmojiPicker, setEmojiPicker] = React.useState<React.ComponentType<any> | null>(null);

    React.useEffect(() => {
        import('emoji-picker-react').then((mod) => {
            setEmojiPicker(() => mod.default);
        });
    }, []);

    return (
        <Popover open={open} onOpenChange={onOpenChange}>
            <PopoverTrigger asChild>
                <motion.button
                    className={cn(
                        "w-8 h-8 flex items-center justify-center transition-colors text-on-surface-variant hover:text-on-surface",
                        open
                            ? "bg-surface-container-highest text-on-surface"
                            : "hover:bg-surface-container-highest"
                    )}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    transition={m3Transitions.expressiveSpring}
                >
                    <Icons.EmojiEmotions className="text-lg" />
                </motion.button>
            </PopoverTrigger>
            <PopoverContent
                className="w-[350px] p-0 bg-transparent border-none shadow-none"
                align="end"
                sideOffset={8}
            >
                {EmojiPicker && (
                    <EmojiPicker
                        onEmojiClick={(emojiData: { emoji: string }) => {
                            onSelect?.(emojiData.emoji);
                            onOpenChange(false);
                        }}
                        theme={theme}
                        lazyLoadEmojis
                        searchPlaceHolder="Emoji ara..."
                        skinTonesDisabled
                        previewConfig={{ showPreview: false }}
                        width="100%"
                        height={350}
                    />
                )}
            </PopoverContent>
        </Popover>
    );
}

// More Options Dropdown Menu
function MoreOptionsMenu({ isOwnMessage, recentEmojis = ["👍", "❤️", "😂"], onEdit, onDelete, onReact, open, onOpenChange }: {
    isOwnMessage: boolean;
    recentEmojis?: string[];
    onEdit: () => void;
    onDelete: () => void;
    onReact?: (emoji: string) => void;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    return (
        <DropdownMenu open={open} onOpenChange={onOpenChange}>
            <DropdownMenuTrigger asChild>
                <motion.button
                    className={cn(
                        "w-8 h-8 flex items-center justify-center transition-colors text-on-surface-variant hover:text-on-surface",
                        open
                            ? "bg-surface-container-highest text-on-surface"
                            : "hover:bg-surface-container-highest"
                    )}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    transition={m3Transitions.expressiveSpring}
                >
                    <Icons.MoreHoriz className="text-lg" />
                </motion.button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                className="w-56 bg-surface-container-high border-outline-variant shadow-e3"
                align="end"
                sideOffset={8}
            >
                {/* Quick Reactions in Menu */}
                <div className="flex justify-center gap-1 p-2 border-b border-outline-variant/30">
                    {recentEmojis.map((emoji, i) => (
                        <motion.button
                            key={i}
                            onClick={() => {
                                onReact?.(emoji);
                                onOpenChange(false);
                            }}
                            className="w-9 h-9 flex items-center justify-center text-xl hover:bg-surface-container-highest rounded-m transition-colors"
                            {...m3HoverTap.expressive}
                        >
                            {emoji}
                        </motion.button>
                    ))}
                    <motion.button
                        className="w-9 h-9 flex items-center justify-center hover:bg-surface-container-highest rounded-m transition-colors"
                        {...m3HoverTap.expressive}
                    >
                        <Icons.EmojiEmotions className="text-xl" />
                    </motion.button>
                </div>

                <div className="p-1">
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.AddReaction className="text-lg" />
                        <span>Tepki Ekle</span>
                        <Icons.ChevronRight className="ml-auto text-on-surface-variant" />
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.EmojiEmotions className="text-lg" />
                        <span>Tepkileri Görüntüle</span>
                    </DropdownMenuItem>
                </div>

                <DropdownMenuSeparator className="bg-outline-variant/30" />

                <div className="p-1">
                    {isOwnMessage && (
                        <DropdownMenuItem className="gap-3 cursor-pointer" onClick={onEdit}>
                            <Icons.Edit className="text-lg" />
                            <span>Mesajı Düzenle</span>
                        </DropdownMenuItem>
                    )}
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.Reply className="text-lg" />
                        <span>Yanıtla</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.Forward className="text-lg" />
                        <span>İlet</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.Forum className="text-lg" />
                        <span>Alt Başlık Oluştur</span>
                    </DropdownMenuItem>
                </div>

                <DropdownMenuSeparator className="bg-outline-variant/30" />

                <div className="p-1">
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.ContentCopy className="text-lg" />
                        <span>Metni Kopyala</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.PushPin className="text-lg" />
                        <span>Mesajı Sabitle</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.Apps className="text-lg" />
                        <span>Uygulamalar</span>
                        <Icons.ChevronRight className="ml-auto text-on-surface-variant" />
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.MarkUnread className="text-lg" />
                        <span>Okunmadı Olarak İşaretle</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.Link className="text-lg" />
                        <span>Mesaj Bağlantısını Kopyala</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-3 cursor-pointer">
                        <Icons.RecordVoiceOver className="text-lg" />
                        <span>Mesajı Söylet</span>
                    </DropdownMenuItem>
                </div>

                {isOwnMessage && (
                    <>
                        <DropdownMenuSeparator className="bg-outline-variant/30" />
                        <div className="p-1">
                            <DropdownMenuItem className="gap-3 cursor-pointer text-error">
                                <Icons.Delete className="text-lg" />
                                <span>Tepkileri Sil</span>
                                <Icons.ChevronRight className="ml-auto text-on-surface-variant" />
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-3 cursor-pointer text-error">
                                <Icons.DeleteForever className="text-lg" />
                                <span>Bütün Tepkileri Sil</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-3 cursor-pointer text-error" onClick={onDelete}>
                                <Icons.Delete className="text-lg" />
                                <span>Mesajı Sil</span>
                            </DropdownMenuItem>
                        </div>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
