import type { UserPicksStatus } from '@/entities/prediction';

const PAST: UserPicksStatus = 'past';
const API_PAGE_MAX = 100;

export const RECAP_PICKS_PAGE = {
    status: PAST,
    limit: API_PAGE_MAX,
};
