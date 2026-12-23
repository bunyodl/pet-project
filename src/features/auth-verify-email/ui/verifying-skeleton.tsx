import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

export function VerifyingSkeleton() {
    return (
        <View aria-busy className="flex-1 items-center px-6 pt-37.5">
            <Skeleton className="greyball-icon-tile-border size-22 rounded-none" />
            <Skeleton className="mt-7 h-8 w-56" />
            <Skeleton className="mt-3 h-5 w-72" />
            <Skeleton className="mt-2 h-5 w-52" />
        </View>
    );
}
