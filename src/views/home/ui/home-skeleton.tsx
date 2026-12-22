import { View } from 'react-native';

import { SafeTop } from '@/shared/ui/safe-top';
import { Skeleton } from '@/shared/ui/skeleton';

const QUICK_LINK_TILES = [0, 1, 2, 3];

export function HomeSkeleton() {
    return (
        <View
            aria-busy
            aria-label="Loading Home"
            className="bg-background flex-1 overflow-hidden"
        >
            <SafeTop variant="large-title" />
            <View className="gap-5 px-4">
                <View className="gap-2.5">
                    <Skeleton className="rounded-pill h-3.5 w-30" />
                    <Skeleton className="h-7 w-65 rounded-[8px]" />
                </View>
                <Skeleton className="h-12 rounded-lg" />
                <Skeleton className="greyball-border h-75 rounded-none" />
                <View className="flex-row gap-2">
                    {QUICK_LINK_TILES.map(tile => (
                        <Skeleton
                            key={tile}
                            className="h-19 flex-1 rounded-xl"
                        />
                    ))}
                </View>
                <Skeleton className="h-5 w-40 rounded-[8px]" />
                <View className="flex-row gap-3">
                    <Skeleton className="greyball-border h-35 w-62 rounded-none" />
                    <Skeleton className="greyball-border h-35 flex-1 rounded-none" />
                </View>
            </View>
        </View>
    );
}
