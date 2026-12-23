import { ScrollView, View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { SKELETON_BOUT_ROWS } from '../config/event-skeleton';

export function EventSkeleton() {
    return (
        <ScrollView
            aria-busy
            aria-label="Loading event"
            className="bg-background"
            scrollEnabled={false}
        >
            <Skeleton className="h-75 rounded-none" />
            <View className="gap-3.5 px-4 pt-5.5">
                <View className="flex-row gap-2">
                    <Skeleton className="rounded-pill h-6.5 w-20" />
                    <Skeleton className="rounded-pill h-6.5 w-28" />
                </View>
                <Skeleton className="h-8 w-65 rounded-lg" />
                <Skeleton className="h-4.5 w-60 rounded-lg" />
                <Skeleton className="h-16 rounded-none" />
            </View>
            <View className="border-border mt-6 h-12 flex-row gap-6 border-b px-4">
                <Skeleton className="mt-4 h-4 w-20 rounded-lg" />
                <Skeleton className="mt-4 h-4 w-14 rounded-lg" />
                <Skeleton className="mt-4 h-4 w-14 rounded-lg" />
            </View>
            <View className="gap-2.5 px-4 pt-5.5">
                {SKELETON_BOUT_ROWS.map(row => (
                    <Skeleton key={row} className="h-32 rounded-xl" />
                ))}
            </View>
        </ScrollView>
    );
}
