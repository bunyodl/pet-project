import { ScrollView, View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { SKELETON_FACT_ROWS } from '../config/fighter-skeleton';

export function FighterSkeleton() {
    return (
        <ScrollView
            aria-busy
            aria-label="Loading fighter"
            className="bg-background"
            scrollEnabled={false}
        >
            <Skeleton className="h-75 rounded-none" />
            <View className="gap-3.5 px-4 pt-5.5">
                <Skeleton className="h-4.5 w-24 rounded-lg" />
                <Skeleton className="h-8 w-60 rounded-lg" />
                <Skeleton className="h-4.5 w-40 rounded-lg" />
                <Skeleton className="h-12 rounded-lg" />
            </View>
            <Skeleton className="mx-4 mt-5.5 h-48 rounded-xl" />
            <View className="border-border mt-6 h-12 flex-row gap-6 border-b px-4">
                <Skeleton className="mt-4 h-4 w-16 rounded-lg" />
                <Skeleton className="mt-4 h-4 w-24 rounded-lg" />
                <Skeleton className="mt-4 h-4 w-12 rounded-lg" />
            </View>
            <View className="gap-3 px-4 pt-5.5">
                <Skeleton className="h-24 rounded-xl" />
                {SKELETON_FACT_ROWS.map(row => (
                    <Skeleton key={row} className="h-6 rounded-lg" />
                ))}
            </View>
        </ScrollView>
    );
}
