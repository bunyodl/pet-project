import type { UserPicksStatus } from '../../config/picks-tabs.config';
import type { UserPicksEvent } from '../../model/types/user-picks-event.type';

export interface GetUserPicksQuery {
    status: UserPicksStatus;
    limit: number;
    offset: number;
}

export interface GetUserPicksResponse {
    eventsCount: number;
    events: UserPicksEvent[];
}
