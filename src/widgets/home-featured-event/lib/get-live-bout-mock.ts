import type { LiveBout } from '../types/featured-event-data.type';

const MOCK_CURRENT_BOUT = 3;

export function getLiveBoutMock(total: number): LiveBout | null {
    if (total === 0) {
        return null;
    }
    return { current: Math.min(MOCK_CURRENT_BOUT, total), total };
}
