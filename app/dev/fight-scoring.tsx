import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { FightScorecard } from '@/widgets/fight-scorecard';

import { usePredictionSettings } from '@/features/prediction-settings';
import { useScoreRound } from '@/features/score-round';

import type { RoundScoringPhase, SavedRound } from '@/shared/api/mock/round-scoring/round-scoring';
import { writeRoundCards } from '@/shared/api/mock/round-scoring/round-scoring-store';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { useNow } from '@/shared/hooks/use-now';
import { Pill } from '@/shared/ui/pill';
import { Text } from '@/shared/ui/text';

const FIGHT_ID = 7;
const PHASES: readonly RoundScoringPhase[] = ['before', 'live', 'after'];
const FIGHTERS = [
    { name: 'Nurlanova', fullName: 'Aliya Nurlanova', imageUri: null },
    { name: 'Castillo', fullName: 'Rosa Castillo', imageUri: null },
] as const;
const FIRST_ROUND: SavedRound = {
    round: 1,
    winner: 'left',
    margin: 1,
    scoredLive: true,
};

function useSeededUser(): { userId: string | undefined; seeded: boolean } {
    const { data: user } = useGetCurrentUser();
    const userId = user?.id;
    const seeded = useQuery({
        queryKey: ['dev-fight-scoring-seed', userId],
        queryFn: async () => {
            if (userId) {
                await writeRoundCards(userId, { [FIGHT_ID]: [FIRST_ROUND] });
            }
            return true;
        },
        enabled: user !== undefined,
        staleTime: Number.POSITIVE_INFINITY,
        meta: { persist: false },
    });
    return { userId, seeded: seeded.data === true };
}

function ScoringControls({
    phase,
    onPhase,
}: {
    phase: RoundScoringPhase;
    onPhase: (phase: RoundScoringPhase) => void;
}) {
    const { settings, setSetting } = usePredictionSettings();
    return (
        <View className="flex-row flex-wrap gap-2 px-4 pt-4">
            {PHASES.map(item => (
                <Pill
                    key={item}
                    variant={item === phase ? 'primary' : 'off'}
                    onPress={() => onPhase(item)}
                >
                    {item}
                </Pill>
            ))}
            <Pill
                variant={settings.scoreBlind ? 'primary' : 'off'}
                onPress={() => setSetting('scoreBlind', !settings.scoreBlind)}
            >
                score blind
            </Pill>
        </View>
    );
}

export default function FightScoringScreen() {
    const [phase, setPhase] = useState<RoundScoringPhase>('live');
    const now = useNow(1000);
    const { open } = useScoreRound();
    const { userId, seeded } = useSeededUser();

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="pt-safe gap-4 pb-12"
        >
            <ScoringControls phase={phase} onPhase={setPhase} />
            {userId ? null : (
                <Text className="text-caption text-text-muted px-4">
                    Signed out: open this through /dev/preview-session?to=/dev/fight-scoring to keep
                    a card.
                </Text>
            )}
            {seeded ? (
                <FightScorecard
                    className="mx-4"
                    fightId={FIGHT_ID}
                    discipline="MMA"
                    roundCount={3}
                    startsAt={null}
                    eventFinished={false}
                    forcePhase={phase}
                    fighters={FIGHTERS}
                    now={now}
                    onScoreRound={round => open(FIGHT_ID, round)}
                />
            ) : null}
        </ScrollView>
    );
}
