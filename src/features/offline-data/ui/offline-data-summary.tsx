import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';
import { Text } from '@/shared/ui/text';

import { formatMegabytes } from '../lib/format-megabytes';
import type { OfflineDataSize } from '../types/offline-data-size.type';
import { OfflineDataBar } from './offline-data-bar';
import { OfflineDataLegend } from './offline-data-legend';

export function OfflineDataSummary({ size }: { size?: OfflineDataSize }) {
    return (
        <View className="gap-3 p-4">
            <View className="flex-row items-baseline justify-between gap-3">
                <Text className="text-body-lg font-semibold">
                    Saved on this phone
                </Text>
                {size ? (
                    <Text className="text-number-cell font-display">
                        {formatMegabytes(size.totalBytes)}
                    </Text>
                ) : (
                    <Skeleton className="h-6 w-16 rounded-xs" />
                )}
            </View>
            {size ? (
                <>
                    <OfflineDataBar size={size} />
                    <OfflineDataLegend size={size} />
                    <Text className="text-caption text-text-muted">
                        Images are cached separately and aren’t counted here.
                    </Text>
                </>
            ) : (
                <View aria-busy className="gap-3">
                    <Skeleton className="rounded-pill h-2.5 w-full" />
                    <Skeleton className="h-4 w-48 rounded-xs" />
                </View>
            )}
        </View>
    );
}
