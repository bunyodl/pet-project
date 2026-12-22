import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { SKELETON_ROWS } from '../config/leaderboard-config';

export function LeaderboardSkeleton() {
    return (
        <View aria-busy>
            <View className="flex-row items-end gap-2 px-4 pt-4">
                <Skeleton className="h-52 flex-1" />
                <Skeleton className="h-60 flex-1" />
                <Skeleton className="h-44 flex-1" />
            </View>
            <View className="mx-4 mt-4">
                {SKELETON_ROWS.map(row => (
                    <View
                        key={row}
                        className="border-divider flex-row items-center gap-3 border-b py-3"
                    >
                        <Skeleton className="h-5 w-7" />
                        <Skeleton className="size-8.5 rounded-full" />
                        <View className="flex-1 gap-2">
                            <Skeleton className="h-4 w-2/5" />
                            <Skeleton className="h-3 w-3/5" />
                        </View>
                        <Skeleton className="h-4 w-16" />
                    </View>
                ))}
            </View>
        </View>
    );
}
