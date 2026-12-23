import { View } from 'react-native';

import { FighterPickCard } from '@/entities/prediction';

import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';
import { Text } from '@/shared/ui/text';

import type { ScoreFightFighter } from '../types/score-fight.type';

interface FighterChoiceProps {
    question: string;
    fighters: readonly [ScoreFightFighter, ScoreFightFighter];
    winner: FighterSide | undefined;
    onChange: (winner: FighterSide) => void;
}

export function FighterChoice({ question, fighters, winner, onChange }: FighterChoiceProps) {
    const [left, right] = fighters;

    return (
        <View className="gap-2">
            <Text className="text-body-sm text-ink font-semibold">{question}</Text>
            <View role="radiogroup" aria-label={question} className="flex-row gap-2">
                <FighterPickCard
                    fighter={left}
                    selected={winner === 'left'}
                    onSelect={() => onChange('left')}
                />
                <FighterPickCard
                    fighter={right}
                    selected={winner === 'right'}
                    onSelect={() => onChange('right')}
                />
            </View>
        </View>
    );
}
