import type { WrappedYear } from '@/shared/api/mock/wrapped/wrapped';

export interface WrappedUser {
    id: string;
    name: string;
    initials: string;
    image: string | null;
}

export interface WrappedStory {
    year: WrappedYear;
    user: WrappedUser;
}
