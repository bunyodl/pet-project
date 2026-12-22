import { View } from 'react-native';

import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';
import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import type { ScoreFightFighter } from '../types/score-fight.type';

type VerdictRowProps = {
    fighters: readonly [ScoreFightFighter, ScoreFightFighter];
    winner: FighterSide;
};

export function VerdictRow({ fighters, winner }: VerdictRowProps) {
    const name = fighters[winner === 'left' ? 0 : 1].name;

    return (
        <View
            accessible
            aria-label={`Your verdict: ${name}`}
            className="border-border min-h-16 flex-row items-center justify-between gap-3 rounded-lg border px-3.5 py-2"
        >
            <Text className="text-micro text-text-muted font-semibold">
                Your verdict
            </Text>
            <Text
                className={cn(
                    'font-display text-number-sm',
                    winner === 'left' ? 'text-primary-text' : 'text-ink',
                )}
            >
                {name}
            </Text>
        </View>
    );
}
