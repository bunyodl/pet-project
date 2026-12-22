import { Trophy } from 'lucide-react-native';
import type { ReactElement } from 'react';
import { type RefreshControlProps, ScrollView, View } from 'react-native';

import type { WeightClassRanking } from '@/shared/api/mock/rankings/rankings';
import { EmptyState } from '@/shared/ui/empty-state';

import { ChampionCard } from './champion-card';
import { RankingRow } from './ranking-row';
import { RankingsError } from './rankings-error';
import { RankingsSkeleton } from './rankings-skeleton';
import { SourceLink } from './source-link';

type RankingsContentProps = {
    ranking: WeightClassRanking | undefined;
    isError: boolean;
    onRetry: () => void;
    refreshControl: ReactElement<RefreshControlProps>;
};

export function RankingsContent({
    ranking,
    isError,
    onRetry,
    refreshControl,
}: RankingsContentProps) {
    if (isError) return <RankingsError onRetry={onRetry} />;
    if (!ranking) return <RankingsSkeleton />;

    if (ranking.fighters.length === 0) {
        return (
            <EmptyState
                icon={Trophy}
                title="No Rankings Yet"
                message={`${ranking.organization} hasn't published rankings for this weight class.`}
                className="pt-12"
            />
        );
    }

    return (
        <ScrollView
            contentContainerClassName="pb-6"
            refreshControl={refreshControl}
        >
            {ranking.champion ? (
                <ChampionCard
                    champion={ranking.champion}
                    weightClass={ranking.weightClass}
                />
            ) : null}
            <View role="list" className="mx-4 mt-4">
                {ranking.fighters.map(fighter => (
                    <RankingRow key={fighter.slug} fighter={fighter} />
                ))}
            </View>
            <SourceLink
                organization={ranking.organization}
                url={ranking.sourceUrl}
            />
        </ScrollView>
    );
}
