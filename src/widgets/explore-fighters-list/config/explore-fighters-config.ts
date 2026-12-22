import { fighterQueryKeys } from '@/entities/fighter';

export const FIGHTERS_QUERY_KEY = [
    ...fighterQueryKeys.lists(),
    'explore',
    'infinite',
] as const;

export const PAGE_SIZE = 20;
export const SKELETON_ROWS = Array.from({ length: 8 }, (_, index) => index);
export const ALL_CLASSES = 'all';
export const LOAD_ERROR_MESSAGE =
    'Something went wrong on our side. Please try again in a moment.';
