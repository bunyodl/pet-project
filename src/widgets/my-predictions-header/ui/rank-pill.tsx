import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import type { PredictionProfile } from '@/entities/prediction';

import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

import { formatRankPill } from '../lib/format-rank-pill';
import { useSeasonStanding } from '../model/hooks/use-season-standing';

export function RankPill({ profile }: { profile: PredictionProfile }) {
    const standing = useSeasonStanding(profile);

    if (!standing) return null;

    return (
        <Link href={routes.leaderboard} asChild>
            <Pressable
                role="link"
                hitSlop={7}
                className="bg-ink rounded-pill h-[30px] flex-row items-center px-3 active:opacity-80"
            >
                <Text className="text-caption text-on-dark font-semibold">
                    {formatRankPill(standing)}
                </Text>
            </Pressable>
        </Link>
    );
}
