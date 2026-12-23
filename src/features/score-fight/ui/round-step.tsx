import { View } from 'react-native';

import { MarginPicker } from '@/entities/prediction';

import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';
import { Text } from '@/shared/ui/text';

import type { RoundPick, ScoreFightFighter } from '../types/score-fight.type';
import { FighterChoice } from './fighter-choice';

interface RoundStepProps {
    fighters: readonly [ScoreFightFighter, ScoreFightFighter];
    pick: RoundPick;
    note: string | null;
    onPick: (pick: RoundPick) => void;
}

export function RoundStep({ fighters, pick, note, onPick }: RoundStepProps) {
    return (
        <>
            <FighterChoice
                question="Who won the round?"
                fighters={fighters}
                winner={pick.winner}
                onChange={(winner: FighterSide) => onPick({ winner })}
            />
            <View className="gap-2">
                <Text className="text-body-sm text-ink font-semibold">By how much?</Text>
                <MarginPicker margin={pick.margin} onChange={margin => onPick({ margin })} />
            </View>
            {note ? <Text className="text-micro text-text-muted px-1">{note}</Text> : null}
        </>
    );
}
