import { View } from 'react-native';

import { LOSS_SEGMENT } from '../config/record-segments';
import type { RecordSummary } from '../lib/get-record-summary';

export function RecordBar({ methods, losses }: Omit<RecordSummary, 'value'>) {
    const segments = [
        ...methods,
        { label: LOSS_SEGMENT.label, fill: LOSS_SEGMENT.fill, count: losses },
    ].filter(segment => segment.count > 0);

    if (segments.length === 0) return null;

    return (
        <View
            aria-hidden
            className="bg-surface h-2 flex-row overflow-hidden rounded-full"
        >
            {segments.map(segment => (
                <View
                    key={segment.label}
                    className={segment.fill}
                    style={{ flex: segment.count }}
                />
            ))}
        </View>
    );
}
