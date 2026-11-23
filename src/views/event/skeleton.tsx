import { ScrollView, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Card } from '@/shared/ui/card';
import { HeroBackgroundDecor } from '@/shared/ui/hero-background-decor';
import { Skeleton } from '@/shared/ui/skeleton';

export function EventDetailsPageSkeleton() {
    return (
        <ScrollView
            aria-busy
            aria-label="Loading event details"
            className="bg-background"
            contentContainerClassName="z-20 flex-col gap-10 px-6"
        >
            <View className="relative">
                <HeroBackgroundDecor className="-top-48 left-1/2 -z-10 w-full max-w-100 shrink-0 -translate-x-1/2 overflow-visible" />
                <EventDetailsCardSkeleton />
            </View>

            <EventFightsListSkeleton />
        </ScrollView>
    );
}

function EventDetailsCardSkeleton() {
    return (
        <View className="z-20 mt-14 flex-col gap-5">
            <View className="flex-col gap-2">
                <View className="items-center">
                    <Skeleton className="h-8 w-[280px]" />
                </View>
                <View className="items-center">
                    <Skeleton className="h-4 w-[200px]" />
                </View>
            </View>

            <View className="w-full flex-row flex-wrap items-center justify-between gap-2">
                <Skeleton className="h-[58px] flex-1 rounded-lg" />
                <Skeleton className="h-[58px] flex-1 rounded-lg" />
            </View>

            <Card className="bg-surface-2 relative w-full gap-3 border-0 px-3 py-4 shadow-none">
                <Skeleton className="absolute -top-3 right-4 size-[30px] rounded-full" />
                {[0, 1, 2, 3].map(row => (
                    <View
                        key={row}
                        className={cn(
                            'h-[34px] w-full flex-row items-center justify-between pb-2',
                            row < 3 && 'border-line-2 border-b',
                        )}
                    >
                        <Skeleton className="h-4 w-[80px]" />
                        <Skeleton className="h-4 w-[120px]" />
                    </View>
                ))}
            </Card>
        </View>
    );
}

// Shaped like the fight result card (GM-131). The web skeleton models the
// prediction card; its prediction-only shapes come back in GM-302b.
function EventFightsListSkeleton() {
    return (
        <View aria-label="Event fights" className="w-full flex-col gap-8 pb-8">
            <EventFightsGroupSkeleton rows={[0, 1, 2]} />
            <EventFightsGroupSkeleton rows={[0, 1]} />
        </View>
    );
}

function EventFightsGroupSkeleton({ rows }: { rows: number[] }) {
    return (
        <View className="flex-col gap-4">
            <View className="border-line-1 flex-row items-center justify-between border-b pb-2">
                <Skeleton className="h-5 w-[100px]" />
            </View>
            {rows.map(row => (
                <EventFightCardSkeleton key={row} />
            ))}
        </View>
    );
}

function EventFightCardSkeleton() {
    return (
        <Card className="border-line-1 bg-surface-2 relative w-full flex-col items-center gap-1.5 rounded-xl border p-6 pt-4 shadow-none">
            <View className="flex-col items-center gap-1.5">
                <Skeleton className="h-4 w-[140px]" />
                <Skeleton className="h-3.5 w-[60px]" />
            </View>
            <View className="relative w-full flex-row items-start justify-between gap-1">
                <EventFighterColumnSkeleton position="left" />
                <EventFighterColumnSkeleton position="right" />
            </View>
        </Card>
    );
}

function EventFighterColumnSkeleton({
    position,
}: {
    position: 'left' | 'right';
}) {
    return (
        <View
            className={cn(
                'w-2/5 min-w-0 flex-col gap-1',
                position === 'right' ? 'items-end' : 'items-start',
            )}
        >
            <Skeleton className="size-15 shrink-0 rounded-full" />
            <Skeleton className="mt-1 h-3 w-[60px]" />
            <Skeleton className="h-3.5 w-[90px]" />
        </View>
    );
}
