import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import { EMPTY_VALUE, TAPE_ROWS } from '../config/tape-rows';
import type { FightTaleOfTheTapeProps } from '../types/fight-tale-of-the-tape-props.type';

export function FightTaleOfTheTape({ fighters }: FightTaleOfTheTapeProps) {
    const [left, right] = fighters;

    return (
        <View role="region" aria-label="Tale of the Tape">
            <Text
                role="heading"
                className="text-card-title mb-1.5 font-semibold"
            >
                Tale of the Tape
            </Text>
            {TAPE_ROWS.map(row => (
                <View
                    key={row.field}
                    className="border-divider min-h-11 flex-row items-center gap-2 border-b"
                >
                    <Text className="text-body flex-1 font-semibold">
                        {left[row.field] ?? EMPTY_VALUE}
                    </Text>
                    <Text className="text-caption text-text-muted">
                        {row.label}
                    </Text>
                    <Text className="text-body flex-1 text-right font-semibold">
                        {right[row.field] ?? EMPTY_VALUE}
                    </Text>
                </View>
            ))}
        </View>
    );
}
