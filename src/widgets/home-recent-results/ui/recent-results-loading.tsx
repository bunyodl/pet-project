import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

const ROWS = Array.from({ length: 3 }, (_, index) => index);

export function RecentResultsLoading() {
    return (
        <View aria-busy aria-label="Loading recent results">
            {ROWS.map(item => (
                <View
                    key={item}
                    className="border-divider flex-row items-center gap-3.5 border-b py-3.5"
                >
                    <Skeleton className="size-11 rounded-full" />
                    <View className="flex-1 gap-1.5">
                        <Skeleton className="h-4 w-48" />
                        <Skeleton className="h-3.5 w-60" />
                    </View>
                    <Skeleton className="h-6 w-7 rounded-full" />
                </View>
            ))}
        </View>
    );
}
