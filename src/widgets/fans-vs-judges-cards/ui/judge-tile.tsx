import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { JudgeTileModel } from '../types/card-row.type';

export function JudgeTile({ label, score, fans }: JudgeTileModel) {
    return (
        <View
            accessible
            aria-label={`${label}: ${score}, ${fans}`}
            className="bg-surface-subtle border-divider flex-1 items-center gap-0.5 rounded-md border p-2.5"
        >
            <Text className="text-micro text-text-muted">{label}</Text>
            <Text className="font-display text-number-sm">{score}</Text>
            <Text className="text-micro text-text-muted">{fans}</Text>
        </View>
    );
}
