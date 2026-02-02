// Material Symbols Icon Component
// Uses Google Material Symbols font

import { cn } from "@/lib/utils";

interface MaterialIconProps {
    name: string;
    className?: string;
    size?: "sm" | "md" | "lg" | "xl";
    filled?: boolean;
    weight?: 100 | 200 | 300 | 400 | 500 | 600 | 700;
}

const sizeClasses = {
    sm: "text-base", // 16px
    md: "text-xl",   // 20px
    lg: "text-2xl",  // 24px
    xl: "text-3xl",  // 30px
};

export function MaterialIcon({
    name,
    className,
    size = "md",
    filled = false,
    weight = 400,
}: MaterialIconProps) {
    return (
        <span
            className={cn(
                "material-symbols-outlined select-none",
                sizeClasses[size],
                className
            )}
            style={{
                fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' 24`,
            }}
        >
            {name}
        </span>
    );
}

// Pre-defined icon shortcuts for common Discord-like UI icons
export const Icons = {
    // Navigation & Actions
    Hash: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="tag" {...props} />,
    VolumeUp: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="volume_up" {...props} />,
    Campaign: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="campaign" {...props} />,
    Add: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="add" {...props} />,
    Settings: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="settings" {...props} />,
    ChevronDown: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="expand_more" {...props} />,
    ChevronRight: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="chevron_right" {...props} />,
    Home: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="home" {...props} />,
    Explore: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="explore" {...props} />,
    Folder: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="folder" {...props} />,

    // Message Actions
    Edit: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="edit" {...props} />,
    Reply: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="reply" {...props} />,
    Forward: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="forward" {...props} />,
    MoreHoriz: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="more_horiz" {...props} />,
    MoreVert: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="more_vert" {...props} />,
    AddReaction: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="add_reaction" {...props} />,
    EmojiEmotions: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="emoji_emotions" {...props} />,

    // Content Actions
    ContentCopy: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="content_copy" {...props} />,
    PushPin: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="push_pin" {...props} />,
    Link: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="link" {...props} />,
    Delete: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="delete" {...props} />,
    DeleteForever: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="delete_forever" {...props} />,

    // Thread & Forum
    Forum: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="forum" {...props} />,
    ChatBubble: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="chat_bubble" {...props} />,

    // Status & Notifications
    MarkUnread: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="mark_email_unread" {...props} />,
    Notifications: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="notifications" {...props} />,

    // Media & Files
    Image: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="image" {...props} />,
    AttachFile: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="attach_file" {...props} />,
    Gif: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="gif_box" {...props} />,
    PlayArrow: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="play_arrow" {...props} />,
    Pause: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="pause" {...props} />,
    VideoLibrary: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="video_library" {...props} />,
    OpenInFull: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="open_in_full" {...props} />,
    PictureInPicture: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="picture_in_picture_alt" {...props} />,

    // Audio & Voice
    Mic: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="mic" {...props} />,
    MicOff: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="mic_off" {...props} />,
    Headphones: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="headphones" {...props} />,
    VolumeOff: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="volume_off" {...props} />,

    // User & Profile
    Person: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="person" {...props} />,
    Group: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="group" {...props} />,

    // Apps & Extensions
    Apps: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="apps" {...props} />,
    Extension: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="extension" {...props} />,

    // Misc
    Search: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="search" {...props} />,
    Close: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="close" {...props} />,
    Check: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="check" {...props} />,
    RecordVoiceOver: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="record_voice_over" {...props} />,
    CardGiftcard: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="card_giftcard" {...props} />,
    PhotoCamera: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="photo_camera" {...props} />,
    StickyNote2: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="sticky_note_2" {...props} />,

    // Sticker Picker Icons
    History: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="history" {...props} />,
    Upload: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="upload" {...props} />,
    Visibility: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="visibility" {...props} />,
    Send: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="send" {...props} />,
    Download: (props?: Partial<MaterialIconProps>) => <MaterialIcon name="download" {...props} />,
};
