import type { UserPicksStatus } from '../../config/picks-tabs.config';
import type { UserPicksEvent } from '../../model/types/user-picks-event.type';

/** `limit` and `offset` are required: the API answers 422 without them. */
export interface GetUserPicksQuery {
    status: UserPicksStatus;
    limit: number;
    offset: number;
}

export interface GetUserPicksResponse {
    eventsCount: number;
    events: UserPicksEvent[];
}
