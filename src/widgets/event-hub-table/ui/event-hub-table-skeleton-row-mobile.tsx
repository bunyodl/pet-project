import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Card } from '@/shared/ui/card';
import { Skeleton } from '@/shared/ui/skeleton';

interface EventHubTableSkeletonRowMobileProps {
    index: number;
}

/** Loading row: Avatar | Name/Title/Location | Date badge, as the real row. */
export function EventHubTableSkeletonRowMobile({
    index,
}: EventHubTableSkeletonRowMobileProps) {
    return (
        <View
            className={cn(
                'mb-4 h-[88px] w-full flex-row items-center rounded-2xl',
                index % 2 === 0 && 'bg-surface-1',
            )}
        >
            <View className="w-20 p-2">
                <Skeleton className="ml-2 size-15 rounded-full" />
            </View>

            <View className="flex-1 p-2">
                <View className="items-start justify-start gap-1.5 pl-0.5">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3.5 w-1/2" />
                    <Skeleton className="h-3 w-2/3" />
                </View>
            </View>

            <View className="min-w-[100px] p-2">
                <Card className="border-date-badge-border mr-2 ml-auto size-[60px] gap-0 overflow-hidden rounded-[14px] border-[1.5px] p-0 shadow-none">
                    <View className="border-date-badge-border bg-background h-[24px] items-center justify-center border-b-[1.5px]">
                        <Skeleton className="h-3 w-8" />
                    </View>
                    <View className="bg-date-badge-content-bg flex-1 items-center justify-center gap-1 py-1">
                        <Skeleton className="h-4 w-6" />
                        <Skeleton className="h-2 w-6" />
                    </View>
                </Card>
            </View>
        </View>
    );
}
