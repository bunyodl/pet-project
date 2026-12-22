import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import {
    NEUTRAL_RESULT_STYLE,
    RESULT_STYLE,
    UNKNOWN_RESULT,
} from '../config/history-style';
import type { HistoryResult } from '../types/history.type';

export function ResultCircle({ result }: { result: HistoryResult }) {
    const style =
        result === 'W' || result === 'L'
            ? RESULT_STYLE[result]
            : NEUTRAL_RESULT_STYLE;

    return (
        <View
            className={cn(
                'size-8 shrink-0 items-center justify-center rounded-full',
                style.circle,
            )}
        >
            <Text className={cn('text-caption font-bold', style.text)}>
                {result ?? UNKNOWN_RESULT}
            </Text>
        </View>
    );
}
