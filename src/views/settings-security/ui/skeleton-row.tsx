import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

export function SkeletonRow() {
    return (
        <View aria-busy className="min-h-16 justify-center gap-1.5 px-4 py-2.5">
            <Skeleton className="h-4 w-36 rounded-sm" />
            <Skeleton className="h-3 w-24 rounded-sm" />
        </View>
    );
}
