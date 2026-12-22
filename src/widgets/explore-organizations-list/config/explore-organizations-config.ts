import { organizationQueryKeys } from '@/entities/organization';

export const ORGANIZATIONS_QUERY_KEY = [
    ...organizationQueryKeys.lists(),
    'explore',
    'infinite',
] as const;

export const PAGE_SIZE = 20;
export const SKELETON_ROWS = Array.from({ length: 6 }, (_, index) => index);
export const LOAD_ERROR_MESSAGE = "Organizations didn't load.";
