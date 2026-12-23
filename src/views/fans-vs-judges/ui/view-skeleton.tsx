import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { ROWS } from '../config/view-skeleton';

export function ViewSkeleton() {
    return (
        <View aria-busy aria-label="Loading fan cards" className="mt-3 gap-2.5">
            <Skeleton className="h-10 w-full rounded-sm" />
            <Skeleton className="h-5 w-full rounded-sm" />
            {ROWS.map(row => (
                <Skeleton key={row} className="h-36 w-full rounded-lg" />
            ))}
        </View>
    );
}
