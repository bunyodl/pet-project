import { View } from 'react-native';

import { SafeTop } from '@/shared/ui/safe-top';
import { Skeleton } from '@/shared/ui/skeleton';

import { ProfileRowSkeleton } from './profile-row-skeleton';

export function ProfileSkeleton() {
    return (
        <View
            aria-busy
            aria-label="Loading profile"
            className="bg-background flex-1"
        >
            <SafeTop />
            <View className="flex-row justify-end gap-2 px-4">
                <Skeleton className="size-11 rounded-full" />
                <Skeleton className="size-11 rounded-full" />
            </View>
            <View className="items-center gap-1.5 px-4 pt-2">
                <Skeleton className="size-24 rounded-full" />
                <Skeleton className="mt-2.5 h-7 w-40" />
                <Skeleton className="h-4.5 w-52" />
                <Skeleton className="mt-2.5 h-10 w-28 rounded-full" />
            </View>
            <Skeleton className="mx-4 mt-6 h-20 rounded-xl" />
            <Skeleton className="greyball-border mx-4 mt-3.5 h-19.5 rounded-none" />
            <Skeleton className="mx-4 mt-6 h-12 rounded-lg" />
            <View className="px-4 pt-2">
                <ProfileRowSkeleton />
                <ProfileRowSkeleton />
                <ProfileRowSkeleton />
            </View>
        </View>
    );
}
