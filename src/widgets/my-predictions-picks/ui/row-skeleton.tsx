import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

export function RowSkeleton() {
    return (
        <View aria-busy className="border-divider gap-2.5 border-b py-3.5">
            <View className="flex-row items-center gap-3">
                <Skeleton className="size-10 rounded-full" />
                <View className="flex-1 gap-1.5">
                    <Skeleton className="h-4 w-2/5" />
                    <Skeleton className="h-3.5 w-3/5" />
                </View>
            </View>
            <Skeleton className="rounded-pill h-9 w-full" />
        </View>
    );
}
