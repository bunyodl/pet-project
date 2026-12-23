import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { SKELETON_ROWS } from '../config/featured-organizations-config';

export function FeaturedOrganizationsLoading() {
    return (
        <View aria-busy aria-label="Loading organizations">
            {SKELETON_ROWS.map(item => (
                <View key={item} className="flex-row items-center gap-3.5 py-3">
                    <Skeleton className="greyball-border size-13 rounded-none" />
                    <View className="flex-1 gap-1.5">
                        <Skeleton className="h-4 w-40" />
                        <Skeleton className="h-3.5 w-28" />
                    </View>
                </View>
            ))}
        </View>
    );
}
