import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { SKELETON_CELLS, SKELETON_GROUPS } from '../config/achievements-config';

export function AchievementsSkeleton() {
    return (
        <View aria-busy>
            {SKELETON_GROUPS.map(group => (
                <View key={group} className="gap-3 px-4 pt-6">
                    <Skeleton className="h-3.5 w-28" />
                    <View className="flex-row gap-2.5">
                        {SKELETON_CELLS.map(cell => (
                            <View
                                key={cell}
                                className="flex-1 items-center gap-2"
                            >
                                <Skeleton className="size-18 rounded-xl" />
                                <Skeleton className="h-3.5 w-4/5" />
                                <Skeleton className="h-3 w-3/5" />
                            </View>
                        ))}
                    </View>
                </View>
            ))}
        </View>
    );
}
