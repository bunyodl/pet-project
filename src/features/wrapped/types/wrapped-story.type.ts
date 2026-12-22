import type { WrappedYear } from '@/shared/api/mock/wrapped/wrapped';

export type WrappedUser = {
    id: string;
    name: string;
    initials: string;
    image: string | null;
};

export type WrappedStory = {
    year: WrappedYear;
    user: WrappedUser;
};
