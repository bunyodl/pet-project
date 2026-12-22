import { View } from 'react-native';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';

import { FansVsJudgesCards } from '@/widgets/fans-vs-judges-cards';
import { FansVsJudgesLive } from '@/widgets/fans-vs-judges-live';
import { FansVsJudgesOverview } from '@/widgets/fans-vs-judges-overview';
import type { UserFightCard } from '@/widgets/fight-fans-vs-judges-card';

import type { FansVsJudges } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import { motion } from '@/shared/config/motion';
import type { FansVsJudgesView } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

import { buildIntro } from '../lib/build-intro';
import type { FightSummary } from '../types/fight-summary.type';
import { FighterLegend } from './fighter-legend';

const FADE_IN = FadeIn.duration(motion.fast).reduceMotion(ReduceMotion.System);

type ViewBodyProps = {
    view: FansVsJudgesView;
    data: FansVsJudges;
    summary: FightSummary;
    userCard: UserFightCard | null;
};

export function ViewBody({ view, data, summary, userCard }: ViewBodyProps) {
    const { fighterNames, request } = summary;
    const userRounds = userCard?.kind === 'rounds' ? userCard.rounds : [];
    const userTotal = userCard?.kind === 'rounds' ? userCard.total : null;
    const winner = request.winner ?? 'left';

    return (
        <Animated.View key={view} entering={FADE_IN}>
            <Text className="text-caption text-text-secondary mt-3 leading-normal">
                {buildIntro(view, data, fighterNames)}
            </Text>
            <FighterLegend names={fighterNames} />
            <View className="mt-2.5">
                {view === 'overview' ? (
                    <FansVsJudgesOverview
                        data={data}
                        userRounds={userRounds}
                        userTotal={userTotal}
                        fighterNames={fighterNames}
                    />
                ) : null}
                {view === 'live' ? (
                    <FansVsJudgesLive
                        data={data}
                        winner={winner}
                        winnerName={fighterNames[winner === 'left' ? 0 : 1]}
                    />
                ) : null}
                {view === 'cards' ? (
                    <FansVsJudgesCards data={data} userTotal={userTotal} />
                ) : null}
            </View>
        </Animated.View>
    );
}
