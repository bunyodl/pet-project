import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { SKELETON_ROWS } from '../config/explore-fighters-config';

export function ExploreFightersSkeleton() {
    return (
        <View aria-busy className="px-4">
            {SKELETON_ROWS.map(row => (
                <View
                    key={row}
                    className="border-divider flex-row items-center gap-3 border-b py-3"
                >
                    <Skeleton className="size-13 rounded-full" />
                    <View className="flex-1 gap-2">
                        <Skeleton className="h-4 w-40" />
                        <Skeleton className="h-3 w-28" />
                    </View>
                </View>
            ))}
        </View>
    );
}
