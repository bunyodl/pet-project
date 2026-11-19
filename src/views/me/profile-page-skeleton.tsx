import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

export function ProfilePageSkeleton() {
    return (
        <View
            aria-busy
            aria-label="Loading profile details"
            className="flex-col gap-4 px-6 py-6"
        >
            <View className="border-border bg-surface-2 relative rounded-2xl border px-4 pt-5 pb-0">
                <View className="absolute top-0 left-4 -translate-y-1/4 items-center gap-2">
                    <Skeleton className="size-[70px] rounded-2xl" />
                    <Skeleton className="h-5 w-24 rounded-full" />
                </View>
                <View className="flex-row items-center gap-4">
                    <View className="w-[70px] shrink-0" />
                    <View className="flex-1 flex-row items-center justify-between gap-6">
                        <Skeleton className="h-7 max-w-[160px] flex-1" />
                        <Skeleton className="h-4 w-20" />
                    </View>
                </View>
                <View className="mt-6 flex-col gap-5">
                    <View className="gap-2">
                        <View className="flex-row justify-between">
                            <Skeleton className="h-3 w-12" />
                            <Skeleton className="h-3 w-12" />
                        </View>
                        <Skeleton className="h-2.5 w-full rounded-full" />
                        <View className="flex-row justify-between">
                            <Skeleton className="h-3 w-12" />
                            <Skeleton className="h-3 w-12" />
                        </View>
                    </View>
                    <View className="w-full flex-row gap-3">
                        <Skeleton className="h-[74px] flex-1 rounded-lg" />
                        <Skeleton className="h-[74px] flex-1 rounded-lg" />
                        <Skeleton className="h-[74px] flex-1 rounded-lg" />
                    </View>
                </View>
                <View className="mt-5 flex-row gap-4 pt-4">
                    <Skeleton className="h-7 w-[120px]" />
                    <Skeleton className="h-7 w-[110px]" />
                </View>
            </View>
            {/* Milestone 3: GM-308 adds <ProfilePicksSkeleton /> here */}
        </View>
    );
}
