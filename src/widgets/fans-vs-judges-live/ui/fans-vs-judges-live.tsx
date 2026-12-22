import { View } from 'react-native';

import type { FansVsJudges } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';
import { Card } from '@/shared/ui/card';
import { Text } from '@/shared/ui/text';

import { buildGapNote } from '../lib/build-gap-note';
import { DarkSplitRow } from './dark-split-row';
import { LiveRoundCard } from './live-round-card';

type FansVsJudgesLiveProps = {
    data: FansVsJudges;
    winner: FighterSide;
    winnerName: string;
};

export function FansVsJudgesLive({
    data,
    winner,
    winnerName,
}: FansVsJudgesLiveProps) {
    const note = buildGapNote(data, winner, winnerName);

    return (
        <View aria-label="Live versus after the decision" className="gap-2.5">
            {data.rounds.map(round => (
                <LiveRoundCard
                    key={round.round}
                    round={round}
                    swing={round.round === data.swingRound}
                />
            ))}
            <Card variant="dark" className="gap-2.5">
                <Text className="text-body-sm text-on-dark font-bold">
                    Winner · draw in grey
                </Text>
                <DarkSplitRow
                    label={`Live · ${data.liveCount.toLocaleString('en-US')} fans`}
                    share={data.liveTotal}
                />
                <DarkSplitRow
                    label={`After · ${data.afterCount.toLocaleString('en-US')} fans`}
                    share={data.afterTotal}
                />
            </Card>
            <View className="bg-primary-tint greyball-border px-3.5 py-3">
                <Text className="text-caption leading-normal">
                    {note.lead}
                    <Text className="font-bold">{note.gap}</Text>
                    {note.tail}
                </Text>
            </View>
        </View>
    );
}
