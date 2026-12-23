import { View } from 'react-native';

import { SafeTop } from '@/shared/ui/safe-top';
import { Skeleton } from '@/shared/ui/skeleton';

export function TwoFactorStepSkeleton() {
    return (
        <View
            aria-busy
            aria-label="Loading two-factor authentication"
            className="bg-background flex-1 overflow-hidden"
        >
            <SafeTop />
            <View className="min-h-11 justify-center px-4">
                <Skeleton className="h-5 w-20 rounded-sm" />
            </View>
            <View className="flex-1 gap-4.5 px-6 pt-5 pb-8.5">
                <View className="gap-2">
                    <Skeleton className="h-8 w-56 rounded-[8px]" />
                    <Skeleton className="h-4.5 w-full rounded-sm" />
                    <Skeleton className="h-4.5 w-4/5 rounded-sm" />
                </View>
                <Skeleton className="h-40 rounded-xl" />
                <Skeleton className="mt-auto h-13 rounded-lg" />
            </View>
        </View>
    );
}
