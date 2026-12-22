import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';

import { OFFLINE_DATA_PARTS } from '../config/offline-data-parts';
import type { OfflineDataSize } from '../types/offline-data-size.type';

export function OfflineDataBar({ size }: { size: OfflineDataSize }) {
    const filled = OFFLINE_DATA_PARTS.filter(
        part => size.partBytes[part.key] > 0,
    );

    return (
        <View
            aria-hidden
            className="bg-divider rounded-pill h-2.5 flex-row gap-0.5 overflow-hidden"
        >
            {filled.map(part => (
                <View
                    key={part.key}
                    className={cn('h-full', part.swatchClassName)}
                    style={{ flex: size.partBytes[part.key] }}
                />
            ))}
        </View>
    );
}
