import { ScrollView, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Card } from '@/shared/ui/card';
import { Separator } from '@/shared/ui/separator';
import { Skeleton } from '@/shared/ui/skeleton';
import { Text } from '@/shared/ui/text';

function HeaderSkeleton() {
    return (
        <View className="flex-row items-start gap-4">
            <Skeleton className="size-[81px] shrink-0 rounded-full" />
            <View className="flex-1 flex-col gap-1.5">
                <Skeleton className="h-4 w-32" />
                <View className="flex-row items-center gap-1.5">
                    <Skeleton className="h-4 w-[23px] rounded" />
                    <Skeleton className="h-3.5 w-24" />
                </View>
            </View>
            <Skeleton className="h-8 w-20 rounded-full" />
        </View>
    );
}

function StatBarSkeleton() {
    return (
        <View className="flex-col gap-1.5">
            <Skeleton className="h-4 w-16" />
            <View className="flex-row items-center gap-2.5">
                <Skeleton className="h-3.5 flex-1 rounded" />
                <Skeleton className="h-3 w-16 shrink-0" />
            </View>
        </View>
    );
}

function StatsCardSkeleton() {
    return (
        <Card className="border-line-1 bg-surface-2 relative w-full flex-col gap-4 p-4 shadow-none">
            <Skeleton className="absolute -top-3 right-4 size-[30px] rounded-full" />

            <View className="w-full flex-col gap-4">
                <View className="border-line-1 h-[30px] w-full flex-row justify-start gap-4 border-b">
                    <Skeleton className="h-[30px] w-1/2" />
                    <Skeleton className="h-[30px] w-1/2" />
                </View>
                <View className="mt-4 flex-col gap-2.5">
                    <StatBarSkeleton />
                    <StatBarSkeleton />
                    <StatBarSkeleton />
                </View>
            </View>

            <View className="mt-2 flex-col">
                {Array.from({ length: 7 }, (_, index) => (
                    <View
                        // biome-ignore lint/suspicious/noArrayIndexKey: static placeholder rows
                        key={index}
                        className={cn(
                            'min-h-[34px] w-full flex-row items-center justify-between py-2.5',
                            index !== 6 && 'border-border border-b',
                        )}
                    >
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-20" />
                    </View>
                ))}
            </View>
        </Card>
    );
}

function ScheduledFightSkeleton() {
    return (
        <Card className="border-line-1 bg-surface-2 relative w-full flex-col gap-0 overflow-hidden p-3 pl-8 shadow-none">
            <View className="bg-primary absolute left-0 h-[58px] w-6 items-center justify-center rounded-r-[17px]">
                <Text className="text-background text-sm font-bold tracking-[-0.05em]">
                    VS
                </Text>
            </View>

            <View className="flex-row items-center gap-3">
                <Skeleton className="size-[60px] shrink-0 rounded-full" />
                <View className="flex-col gap-1">
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="h-3.5 w-32" />
                </View>
            </View>

            <Separator className="my-3" />

            <View className="flex-col gap-1">
                <Skeleton className="h-3.5 w-40" />
                <Skeleton className="h-3 w-32" />
            </View>

            <Separator className="my-3" />

            <View className="flex-col gap-1">
                <Skeleton className="h-3.5 w-36" />
                <Skeleton className="h-3 w-20" />
            </View>
        </Card>
    );
}

function PreviousFightSkeleton() {
    return (
        <View className="bg-surface-1 relative flex-col gap-2 rounded-l-[13.19px] py-4 pr-4 pl-[40px]">
            <View className="absolute top-0 bottom-0 left-0 h-full w-[25px] rounded-l-[17px] bg-gray-300" />

            <View className="flex-row items-center justify-between">
                <View className="flex-col gap-2">
                    <Skeleton className="h-3.5 w-28" />
                    <Skeleton className="h-3 w-16" />
                </View>
                <View className="flex-col items-end gap-2">
                    <Skeleton className="h-3.5 w-32" />
                    <Skeleton className="h-3 w-20" />
                </View>
            </View>

            <View className="border-primary bg-background absolute bottom-2 left-1/2 size-5 -translate-x-1/2 translate-y-1/2 rounded-full border-2" />
        </View>
    );
}

function FightsSectionSkeleton() {
    return (
        <View aria-label="Fighter fight history" className="flex-col gap-6">
            <View className="flex-col gap-4">
                <Skeleton className="h-6 w-40" />
                <View className="flex-col gap-4">
                    <ScheduledFightSkeleton />
                </View>
            </View>

            <View className="flex-col gap-4">
                <Skeleton className="h-7 w-32" />
                <View className="flex-col gap-2">
                    {Array.from({ length: 6 }, (_, index) => (
                        <PreviousFightSkeleton
                            // biome-ignore lint/suspicious/noArrayIndexKey: static placeholder rows
                            key={index}
                        />
                    ))}
                </View>
            </View>
        </View>
    );
}

export function FighterDetailsSkeleton() {
    return (
        <ScrollView
            aria-busy
            aria-label="Loading fighter details"
            className="bg-background"
            contentContainerClassName="z-20 flex-col gap-10 px-6 pb-10"
        >
            <View className="mt-6 flex-col gap-6">
                <HeaderSkeleton />
                <StatsCardSkeleton />
            </View>
            <FightsSectionSkeleton />
        </ScrollView>
    );
}
