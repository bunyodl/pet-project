import type { LiveBout } from '../types/featured-event-data.type';

export function getLiveDetail(liveBout: LiveBout | null) {
    return liveBout ? `Bout ${liveBout.current} of ${liveBout.total}` : null;
}
