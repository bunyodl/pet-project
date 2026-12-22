import { View } from 'react-native';

import type { FansVsJudges } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';
import { Card } from '@/shared/ui/card';
import { FanSplit } from '@/shared/ui/fan-split';
import { Text } from '@/shared/ui/text';

import { buildGapNote } from '../lib/build-gap-note';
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
                <FanSplit
                    tone="dark"
                    leftPercent={data.liveTotal.leftPercent}
                    rightPercent={data.liveTotal.rightPercent}
                    drawPercent={data.liveTotal.drawPercent}
                    label={`Live · ${data.liveCount.toLocaleString('en-US')} fans`}
                    note={`Grey: ${data.liveTotal.drawPercent}% of fans scored it a draw`}
                />
                <FanSplit
                    tone="dark"
                    leftPercent={data.afterTotal.leftPercent}
                    rightPercent={data.afterTotal.rightPercent}
                    drawPercent={data.afterTotal.drawPercent}
                    label={`After · ${data.afterCount.toLocaleString('en-US')} fans`}
                    note={`Grey: ${data.afterTotal.drawPercent}% of fans scored it a draw`}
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
