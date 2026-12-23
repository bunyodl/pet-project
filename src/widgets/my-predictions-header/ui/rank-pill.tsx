import { Link } from 'expo-router';

import type { PredictionProfile } from '@/entities/prediction';

import { routes } from '@/shared/config/routes';
import { Pill } from '@/shared/ui/pill';

import { formatRankPill } from '../lib/format-rank-pill';
import { useSeasonStanding } from '../model/hooks/use-season-standing';

export function RankPill({ profile }: { profile: PredictionProfile }) {
    const standing = useSeasonStanding(profile);

    if (!standing) {
        return null;
    }

    return (
        <Link href={routes.leaderboard} asChild>
            <Pill role="link" size="sm" className="bg-ink active:bg-ink/90">
                {formatRankPill(standing)}
            </Pill>
        </Link>
    );
}
