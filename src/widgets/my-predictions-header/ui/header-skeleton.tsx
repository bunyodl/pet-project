import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

export function HeaderSkeleton() {
    return (
        <View aria-busy className="gap-2 px-4 pt-2">
            <View className="items-center gap-2">
                <Skeleton className="h-29 w-23 rounded-xl" />
                <Skeleton className="h-4.5 w-16" />
                <Skeleton className="h-8 w-48" />
                <Skeleton className="rounded-pill h-[30px] w-52" />
            </View>
            <View className="mt-5 gap-2">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-2.5 w-full rounded-full" />
            </View>
            <View className="mt-4.5 flex-row gap-2">
                <Skeleton className="h-16 flex-1 rounded-lg" />
                <Skeleton className="h-16 flex-1 rounded-lg" />
                <Skeleton className="h-16 flex-1 rounded-lg" />
            </View>
        </View>
    );
}
