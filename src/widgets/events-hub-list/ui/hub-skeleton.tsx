import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { SKELETON_ROW_COUNT } from '../config/hub-list-config';

const ROWS = Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => index);

export function HubSkeleton() {
    return (
        <View aria-busy className="px-4 pt-7">
            {ROWS.map(row => (
                <View
                    key={row}
                    className="border-divider flex-row items-center gap-3.5 border-b py-3.5"
                >
                    <Skeleton className="size-16 rounded-lg" />
                    <View className="flex-1 gap-2">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-3.5 w-1/2" />
                        <Skeleton className="h-3 w-1/3" />
                    </View>
                    <Skeleton className="rounded-pill h-6.5 w-16" />
                </View>
            ))}
        </View>
    );
}
