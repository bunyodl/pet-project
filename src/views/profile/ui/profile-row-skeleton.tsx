import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

export function ProfileRowSkeleton() {
    return (
        <View className="border-divider flex-row items-center gap-3 border-b py-3">
            <Skeleton className="size-12 rounded-full" />
            <View className="flex-1 gap-1.5">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-3.5 w-48" />
            </View>
        </View>
    );
}
