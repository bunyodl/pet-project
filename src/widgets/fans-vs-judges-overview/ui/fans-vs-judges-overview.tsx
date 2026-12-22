import { View } from 'react-native';

import type { CardRound, RoundScore } from '@/features/score-round';

import type { FansVsJudges } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';

import { buildFinalCard } from '../lib/build-final-card';
import { buildRoundCards } from '../lib/build-round-cards';
import { FinalCard } from './final-card';
import { RoundCard } from './round-card';

type FansVsJudgesOverviewProps = {
    data: FansVsJudges;
    userRounds: readonly CardRound[];
    userTotal: RoundScore | null;
    fighterNames: readonly [string, string];
};

export function FansVsJudgesOverview({
    data,
    userRounds,
    userTotal,
    fighterNames,
}: FansVsJudgesOverviewProps) {
    return (
        <View aria-label="Who gave each round to whom" className="gap-2.5">
            {buildRoundCards(data.rounds, data.swingRound, userRounds).map(
                card => (
                    <RoundCard key={card.round} {...card} />
                ),
            )}
            <FinalCard {...buildFinalCard({ data, userTotal, fighterNames })} />
        </View>
    );
}
