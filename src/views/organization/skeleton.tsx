import { ScrollView, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Card, CardContent } from '@/shared/ui/card';
import { Skeleton } from '@/shared/ui/skeleton';

/**
 * Skeleton loader for the organization page, shaped like the loaded screen.
 */
export function OrganizationDetailsSkeleton() {
    return (
        <ScrollView
            aria-busy
            aria-label="Loading organization details"
            className="bg-background"
            contentContainerClassName="flex-col gap-8 px-6 py-8"
        >
            <OrganizationHeaderSkeleton />
            <OrganizationEventsSliderSkeleton />
            <OrganizationUpcomingEventsSliderSkeleton />
            <OrganizationPreviousEventsSkeleton />
        </ScrollView>
    );
}

function OrganizationHeaderSkeleton() {
    return (
        <View className="relative w-full flex-col gap-6">
            <View className="flex-row items-center gap-4">
                <Skeleton className="size-20 shrink-0 rounded-full" />
                <Skeleton className="h-8 w-48" />
            </View>

            <Card className="bg-surface-2 relative w-full gap-3 rounded-xl border-0 p-4 shadow-none">
                <Skeleton className="absolute -top-3 right-4 size-[30px] rounded-full" />

                {[0, 1, 2, 3].map(row => (
                    <View
                        key={row}
                        className="border-line-2 min-h-[34px] w-full flex-row items-center justify-between gap-1 border-b py-2"
                    >
                        <Skeleton className="h-5 w-24" />
                        <Skeleton className="h-5 w-32" />
                    </View>
                ))}

                <View className="min-h-[34px] w-full flex-row items-center justify-between py-2">
                    <Skeleton className="h-5 w-20" />
                    <View className="flex-row items-center gap-4">
                        <Skeleton className="size-[18px] rounded-full" />
                        <Skeleton className="size-[18px] rounded-full" />
                        <Skeleton className="size-[18px] rounded-full" />
                    </View>
                </View>
            </Card>
        </View>
    );
}

function OrganizationEventsSliderSkeleton() {
    return (
        <View className="w-full">
            <Skeleton className="mb-4 h-7 w-32" />

            <Card className="bg-background w-full gap-0 overflow-hidden rounded-2xl border-0 py-0 shadow-none">
                <Skeleton className="h-[131px] w-full rounded-none" />
                <CardContent className="border-line-1 bg-surface-1 flex-col gap-2 border px-4 py-3">
                    <Skeleton className="h-7 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                </CardContent>
            </Card>
        </View>
    );
}

function OrganizationUpcomingEventsSliderSkeleton() {
    return (
        <View className="w-full">
            <Skeleton className="mb-4 h-7 w-48" />

            <View className="w-full flex-row gap-3 overflow-hidden">
                {[1, 2, 3].map(key => (
                    <View key={key} className="w-[199px] shrink-0">
                        <Card className="border-line-1 bg-surface-1 gap-0 overflow-hidden rounded-2xl border p-0 shadow-none">
                            <Skeleton className="h-[212px] w-full rounded-none" />
                            <CardContent className="flex-col gap-2 p-[10px]">
                                <Skeleton className="h-6 w-3/4" />
                                <Skeleton className="h-5 w-2/3" />
                                <Skeleton className="mt-2 h-4 w-1/2" />
                            </CardContent>
                        </Card>
                    </View>
                ))}
            </View>
        </View>
    );
}

function OrganizationPreviousEventsSkeleton() {
    return (
        <View className="w-full">
            <Skeleton className="mb-4 h-7 w-32" />

            <View className="flex-col gap-4">
                {[0, 1, 2].map(idx => (
                    <View
                        key={idx}
                        className={cn(
                            'flex-row items-center gap-4 rounded-2xl p-4',
                            idx % 2 !== 0 ? 'bg-background' : 'bg-surface-1',
                        )}
                    >
                        <Skeleton className="h-[52px] w-[50px] shrink-0 rounded-lg" />

                        <View className="flex-1 flex-col gap-1.5">
                            <Skeleton className="h-5 w-full" />
                            <Skeleton className="h-4 w-2/3" />
                            <Skeleton className="h-4 w-1/2" />
                        </View>

                        <Skeleton className="size-8 rounded-full" />
                    </View>
                ))}
            </View>
        </View>
    );
}
