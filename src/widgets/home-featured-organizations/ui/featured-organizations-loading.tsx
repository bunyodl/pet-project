import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

const ROWS = Array.from({ length: 2 }, (_, index) => index);

export function FeaturedOrganizationsLoading() {
    return (
        <View aria-busy aria-label="Loading organizations">
            {ROWS.map(item => (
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
