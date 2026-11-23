import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { SKELETON_ROWS } from '../config/explore-events-config';

export function ExploreEventsSkeleton() {
    return (
        <View aria-busy className="px-4 pt-5.5">
            <Skeleton className="mb-1.5 h-4 w-24" />
            {SKELETON_ROWS.map(row => (
                <View
                    key={row}
                    className="border-divider flex-row gap-3.5 border-b py-3"
                >
                    <Skeleton className="h-21 w-16 rounded-md" />
                    <View className="flex-1 gap-2">
                        <Skeleton className="h-3 w-32" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-3 w-1/2" />
                        <Skeleton className="h-3 w-1/3" />
                    </View>
                </View>
            ))}
        </View>
    );
}
