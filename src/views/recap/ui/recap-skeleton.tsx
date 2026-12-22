import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { SKELETON_ROW_KEYS } from '../config/recap-skeleton';

export function RecapSkeleton() {
    return (
        <View aria-busy className="gap-4 px-4 pt-5">
            <Skeleton className="h-8 w-2/3" />
            <View className="flex-row justify-between">
                <Skeleton className="h-14 w-28 rounded-md" />
                <Skeleton className="h-9 w-32 rounded-md" />
            </View>
            <Skeleton className="h-2.5 w-full rounded-full" />
            <View className="flex-row gap-3">
                <Skeleton className="h-18 flex-1 rounded-xl" />
                <Skeleton className="h-18 flex-1 rounded-xl" />
            </View>
            <Skeleton className="h-20 w-full rounded-md" />
            {SKELETON_ROW_KEYS.map(key => (
                <Skeleton key={key} className="h-11 w-full rounded-md" />
            ))}
        </View>
    );
}
