import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

export function PersonalizeSkeleton() {
    return (
        <View aria-busy className="flex-1 gap-7 px-4 pt-14">
            <View className="h-11" />
            <View className="gap-2">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-12 w-full" />
            </View>
            <View className="flex-row flex-wrap gap-2">
                <Skeleton className="rounded-pill h-11 w-20" />
                <Skeleton className="rounded-pill h-11 w-24" />
                <Skeleton className="rounded-pill h-11 w-28" />
            </View>
            <Skeleton className="h-44 w-full" />
        </View>
    );
}
