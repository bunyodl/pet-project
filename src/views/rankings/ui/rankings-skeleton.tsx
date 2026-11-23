import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { SKELETON_ROWS } from '../config/rankings-config';

export function RankingsSkeleton() {
    return (
        <View aria-busy>
            <Skeleton className="mx-4 mt-6 h-32 rounded-md" />
            <View className="mx-4 mt-4">
                {SKELETON_ROWS.map(row => (
                    <View
                        key={row}
                        className="border-divider flex-row items-center gap-3.5 border-b py-3"
                    >
                        <Skeleton className="h-5 w-7" />
                        <Skeleton className="size-11 rounded-full" />
                        <View className="flex-1 gap-2">
                            <Skeleton className="h-4 w-2/5" />
                            <Skeleton className="h-3 w-1/4" />
                        </View>
                        <Skeleton className="rounded-pill h-6.5 w-10" />
                    </View>
                ))}
            </View>
        </View>
    );
}
