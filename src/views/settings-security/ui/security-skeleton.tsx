import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

export function SecuritySkeleton() {
    return (
        <View aria-busy className="gap-5.5">
            <Skeleton className="h-24 w-full rounded-xl" />
            <Skeleton className="h-40 w-full rounded-xl" />
            <Skeleton className="h-24 w-full rounded-xl" />
            <Skeleton className="h-40 w-full rounded-xl" />
        </View>
    );
}
