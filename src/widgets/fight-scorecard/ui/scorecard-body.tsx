import { View } from 'react-native';

import { usePredictionSettings } from '@/features/prediction-settings';
import {
    ScoreRoundSheet,
    useRoundScoring,
    useSavedRounds,
} from '@/features/score-round';

import { Banner } from '@/shared/ui/banner';
import { Pill } from '@/shared/ui/pill';
import { Skeleton } from '@/shared/ui/skeleton';

import type { FightScorecardProps } from '../types/fight-scorecard-props.type';
import { ScorecardBefore } from './scorecard-before';
import { ScorecardLive } from './scorecard-live';

type ScorecardBodyProps = FightScorecardProps & { roundCount: number };

export function ScorecardBody({
    fightId,
    roundCount,
    startsAt,
    eventFinished,
    forcePhase,
    fighters,
    now,
    className,
    onScoreRound,
}: ScorecardBodyProps) {
    const scoring = useRoundScoring({
        fightId,
        roundCount,
        startsAt,
        eventFinished,
        forcePhase,
    });
    const saved = useSavedRounds(fightId);
    const { settings } = usePredictionSettings();
    const state = scoring.data;

    if (state?.phase === 'after') return null;

    return (
        <View className={className}>
            {scoring.isError ? (
                <Banner
                    variant="error"
                    message="Your scorecard could not be loaded."
                    action={
                        <Pill
                            size="sm"
                            variant="outline"
                            onPress={() => void scoring.refetch()}
                        >
                            Try Again
                        </Pill>
                    }
                />
            ) : null}
            {scoring.isPending ? (
                <Skeleton aria-busy className="h-48 w-full" />
            ) : null}
            {state?.phase === 'before' ? (
                <ScorecardBefore roundCount={roundCount} />
            ) : null}
            {state?.phase === 'live' ? (
                <>
                    <ScorecardLive
                        fighters={fighters}
                        roundCount={roundCount}
                        state={state}
                        saved={saved}
                        now={now}
                        onScoreRound={onScoreRound}
                    />
                    <ScoreRoundSheet
                        fightId={fightId}
                        roundCount={roundCount}
                        fighters={fighters}
                        state={state}
                        scoreBlind={settings.scoreBlind}
                    />
                </>
            ) : null}
        </View>
    );
}
