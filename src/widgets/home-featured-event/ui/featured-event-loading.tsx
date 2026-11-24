import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

export function FeaturedEventLoading() {
    return (
        <View aria-busy aria-label="Loading featured event">
            <Skeleton className="greyball-border h-75 rounded-none" />
        </View>
    );
}
