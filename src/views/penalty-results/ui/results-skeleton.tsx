import { View } from 'react-native';

import { SafeTop } from '@/shared/ui/safe-top';
import { Skeleton } from '@/shared/ui/skeleton';

export function ResultsSkeleton() {
    return (
        <View aria-busy className="gap-4 px-4">
            <SafeTop />
            <Skeleton className="h-8 w-48 rounded-md" />
            <Skeleton className="greyball-border h-40 w-full" />
            <Skeleton className="h-16 w-full rounded-lg" />
            <Skeleton className="h-24 w-full rounded-lg" />
            <Skeleton className="h-24 w-full rounded-lg" />
        </View>
    );
}
