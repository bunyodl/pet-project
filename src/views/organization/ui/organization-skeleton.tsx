import { ScrollView, View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

export function OrganizationSkeleton() {
    return (
        <ScrollView
            aria-busy
            aria-label="Loading organization"
            className="bg-background"
            scrollEnabled={false}
        >
            <Skeleton className="h-55 rounded-none" />
            <View className="items-center gap-2.5 px-4">
                <View className="bg-background greyball-border -mt-12 rounded-none p-1">
                    <Skeleton className="greyball-border size-22 rounded-none" />
                </View>
                <Skeleton className="mt-1.5 h-7 w-48 rounded-lg" />
                <Skeleton className="h-4.5 w-32 rounded-lg" />
                <View className="mt-2 w-full flex-row gap-2.5">
                    <Skeleton className="greyball-border h-12 flex-1 rounded-none" />
                    <Skeleton className="h-12 flex-1 rounded-lg" />
                </View>
            </View>
            <Skeleton className="mx-4 mt-5 h-19 rounded-lg" />
            <View className="gap-3 px-4 pt-8">
                <Skeleton className="h-5 w-32 rounded-lg" />
                <Skeleton className="greyball-border h-50 rounded-none" />
            </View>
        </ScrollView>
    );
}
