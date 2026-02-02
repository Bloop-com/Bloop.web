/**
 * Material Icon Compatibility Layer
 * 
 * MIGRATED: Originally used Google Material Symbols font ligatures.
 * Now uses lucide-react icons for consistency and no font dependency.
 * 
 * This file provides backward compatibility for existing code using `Icons.Add`, etc.
 */

import { cn } from "@/lib/utils";
import {
    Hash,
    Volume2,
    Megaphone,
    Plus,
    Settings,
    ChevronDown,
    ChevronRight,
    Home,
    Compass,
    Folder,
    Pencil,
    Reply,
    Forward,
    MoreHorizontal,
    MoreVertical,
    SmilePlus,
    Smile,
    Copy,
    Pin,
    Link,
    Trash,
    Trash2,
    MessageSquare,
    MessageCircle,
    Mail,
    Bell,
    Image,
    Paperclip,
    Film,
    Play,
    Pause,
    Video,
    Maximize,
    PictureInPicture,
    Mic,
    MicOff,
    Headphones,
    VolumeX,
    User,
    Users,
    LayoutGrid,
    Puzzle,
    Search,
    X,
    Check,
    AudioWaveform,
    Gift,
    Camera,
    StickyNote,
    History,
    Upload,
    Eye,
    Send,
    Download,
    type LucideIcon,
} from "lucide-react";

type SizeMap = {
    sm: string;
    md: string;
    lg: string;
    xl: string;
};

const sizeClasses: SizeMap = {
    sm: "size-4",  // 16px
    md: "size-5",  // 20px
    lg: "size-6",  // 24px
    xl: "size-8",  // 32px
};

interface IconProps {
    className?: string;
    size?: keyof SizeMap;
    filled?: boolean;
    weight?: number;
}

// Helper to create icon component with size support
function createIcon(Icon: LucideIcon) {
    return function IconComponent(props?: IconProps) {
        const size = props?.size || "md";
        return (
            <Icon
                className={cn(sizeClasses[size], props?.className)}
            />
        );
    };
}

// Pre-defined icon shortcuts - now using lucide-react
export const Icons = {
    // Navigation & Actions
    Hash: createIcon(Hash),
    VolumeUp: createIcon(Volume2),
    Campaign: createIcon(Megaphone),
    Add: createIcon(Plus),
    Settings: createIcon(Settings),
    ChevronDown: createIcon(ChevronDown),
    ChevronRight: createIcon(ChevronRight),
    Home: createIcon(Home),
    Explore: createIcon(Compass),
    Folder: createIcon(Folder),

    // Message Actions
    Edit: createIcon(Pencil),
    Reply: createIcon(Reply),
    Forward: createIcon(Forward),
    MoreHoriz: createIcon(MoreHorizontal),
    MoreVert: createIcon(MoreVertical),
    AddReaction: createIcon(SmilePlus),
    EmojiEmotions: createIcon(Smile),

    // Content Actions
    ContentCopy: createIcon(Copy),
    PushPin: createIcon(Pin),
    Link: createIcon(Link),
    Delete: createIcon(Trash),
    DeleteForever: createIcon(Trash2),

    // Thread & Forum
    Forum: createIcon(MessageSquare),
    ChatBubble: createIcon(MessageCircle),

    // Status & Notifications
    MarkUnread: createIcon(Mail),
    Notifications: createIcon(Bell),

    // Media & Files
    Image: createIcon(Image),
    AttachFile: createIcon(Paperclip),
    Gif: createIcon(Film),
    PlayArrow: createIcon(Play),
    Pause: createIcon(Pause),
    VideoLibrary: createIcon(Video),
    OpenInFull: createIcon(Maximize),
    PictureInPicture: createIcon(PictureInPicture),

    // Audio & Voice
    Mic: createIcon(Mic),
    MicOff: createIcon(MicOff),
    Headphones: createIcon(Headphones),
    VolumeOff: createIcon(VolumeX),

    // User & Profile
    Person: createIcon(User),
    Group: createIcon(Users),

    // Apps & Extensions
    Apps: createIcon(LayoutGrid),
    Extension: createIcon(Puzzle),

    // Misc
    Search: createIcon(Search),
    Close: createIcon(X),
    Check: createIcon(Check),
    RecordVoiceOver: createIcon(AudioWaveform),
    CardGiftcard: createIcon(Gift),
    PhotoCamera: createIcon(Camera),
    StickyNote2: createIcon(StickyNote),

    // Sticker Picker Icons
    History: createIcon(History),
    Upload: createIcon(Upload),
    Visibility: createIcon(Eye),
    Send: createIcon(Send),
    Download: createIcon(Download),
};

// Legacy component for backward compatibility (renders nothing useful now)
interface MaterialIconProps {
    name: string;
    className?: string;
    size?: keyof SizeMap;
    filled?: boolean;
    weight?: number;
}

export function MaterialIcon({
    name,
    className,
    size = "md",
}: MaterialIconProps) {
    // Fallback: Try to find a matching icon by name
    const IconComponent = (Icons as Record<string, ReturnType<typeof createIcon>>)[name];
    if (IconComponent) {
        return IconComponent({ className, size });
    }

    // If no match, render a placeholder
    return (
        <span className={cn(sizeClasses[size], "inline-flex items-center justify-center", className)}>
            ?
        </span>
    );
}
