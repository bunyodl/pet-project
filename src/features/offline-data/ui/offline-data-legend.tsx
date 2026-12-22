import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { OFFLINE_DATA_PARTS } from '../config/offline-data-parts';
import { formatMegabytes } from '../lib/format-megabytes';
import type { OfflineDataSize } from '../types/offline-data-size.type';

export function OfflineDataLegend({ size }: { size: OfflineDataSize }) {
    return (
        <View className="flex-row flex-wrap gap-3.5">
            {OFFLINE_DATA_PARTS.map(part => (
                <View key={part.key} className="flex-row items-center gap-1.5">
                    <View
                        aria-hidden
                        className={cn(
                            'rounded-pill size-2',
                            part.swatchClassName,
                        )}
                    />
                    <Text className="text-caption text-text-secondary">
                        {`${part.name} · ${formatMegabytes(size.partBytes[part.key])}`}
                    </Text>
                </View>
            ))}
        </View>
    );
}
