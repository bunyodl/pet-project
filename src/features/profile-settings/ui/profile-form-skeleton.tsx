import { View } from 'react-native';

import { SafeTop } from '@/shared/ui/safe-top';
import { Skeleton } from '@/shared/ui/skeleton';

export function ProfileFormSkeleton() {
    return (
        <View aria-busy>
            <SafeTop />
            <View className="items-center gap-3 px-4 pt-7">
                <Skeleton className="size-26 rounded-full" />
                <Skeleton className="h-4 w-24" />
            </View>
            <View className="gap-5 px-4 pt-6">
                <Skeleton className="h-16 rounded-lg" />
                <Skeleton className="h-16 rounded-lg" />
            </View>
        </View>
    );
}
