import { View } from 'react-native';

import { SafeTop } from '@/shared/ui/safe-top';
import { Skeleton } from '@/shared/ui/skeleton';

export function TwoFactorSkeleton() {
    return (
        <View
            aria-busy
            aria-label="Loading two-factor authentication"
            className="bg-surface-subtle flex-1 overflow-hidden px-4"
        >
            <SafeTop />
            <View className="gap-2">
                <View className="min-h-11 justify-center">
                    <Skeleton className="h-5 w-24 rounded-sm" />
                </View>
                <Skeleton className="h-8 w-64 rounded-[8px]" />
            </View>
            <View className="gap-5.5 pt-5">
                <Skeleton className="h-19 rounded-xl" />
                <Skeleton className="h-24 rounded-xl" />
                <Skeleton className="h-40 rounded-xl" />
            </View>
        </View>
    );
}
