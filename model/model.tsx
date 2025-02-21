export interface RootState {
    user?: User | null;

    videoUrl?: string | null;

    isAdmin?: boolean;

    fullName?: string;
}

export interface User {
    id?: number;

    isAdmin?: boolean;

    fullName?: string;

    username?: string;

    avatarUrl?: string;

    bio?: string;

    notificationCount?: number;
}

export interface Comment {
    id?: number;

    content?: string;

    avatarUrl?: string;

    fullName?: string;

    created?: number;
}

export interface Post {
    id?: number;

    title?: string;

    content?: string;

    author?: string;

    created?: number;

    readingTimeMinute?: number;

    viewCount?: number;

    thumbnailImageUrl?: string;

    categories?: Category[];

    datePosted?: number;

    shortTitle?: string;
}

export interface Category {
    id?: number;
}

export interface NavbarModel {
    label?: string;

    href?: string;

    external?: string;

    badge?: string;

    children?: NavbarChildrenModel[];
}

export interface NavbarChildrenModel {
    title?: string;

    path?: string;
}

export interface TwitchChannel {
    id: number;

    displayName: string;

    login: string;

    isLive: number;

    lastLiveTime: number;

    userId: number;

    profileImageUrl: string;
}

export interface Notification {
    id?: number;

    senderId?: number;

    receiverId?: number;

    title?: string;

    content?: string;

    threadId?: number;

    isRead?: number;

    created?: number;

    href?: string;
}

export interface ArticleViewCountDTO {
    totalPost?: number;

    articles?: Post[];
}