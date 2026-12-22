import type { UserPicksFight } from '@/entities/prediction';

import { buildNightBreakdown } from '../lib/build-night-breakdown';
import { settledFromFights } from '../lib/settled-from-fights';
import { NightBreakdown } from './night-breakdown';

export function PicksBreakdown({ fights }: { fights: UserPicksFight[] }) {
    return (
        <NightBreakdown
            breakdown={buildNightBreakdown(settledFromFights(fights))}
        />
    );
}
