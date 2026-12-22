import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

export function RecapSkeleton() {
    return (
        <View aria-busy className="gap-4">
            <Skeleton className="h-64 w-full rounded-br-[32px]" />
            <View className="gap-3 px-4">
                <Skeleton className="h-6 w-32 rounded-md" />
                <Skeleton className="h-14 w-full rounded-md" />
                <Skeleton className="h-14 w-full rounded-md" />
                <Skeleton className="h-14 w-full rounded-md" />
                <Skeleton className="greyball-border h-24 w-full" />
            </View>
        </View>
    );
}
