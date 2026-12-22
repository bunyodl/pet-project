import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { SKELETON_ROWS } from '../config/explore-organizations-config';

export function ExploreOrganizationsSkeleton() {
    return (
        <View aria-busy className="gap-2.5 px-4 pt-12">
            {SKELETON_ROWS.map(row => (
                <View
                    key={row}
                    className="border-border flex-row items-center gap-3 rounded-xl border p-3.5"
                >
                    <Skeleton className="greyball-border size-13 rounded-none" />
                    <View className="flex-1 gap-2">
                        <Skeleton className="h-4 w-40" />
                        <Skeleton className="h-3 w-28" />
                    </View>
                </View>
            ))}
        </View>
    );
}
