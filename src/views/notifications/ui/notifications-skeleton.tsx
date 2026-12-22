import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { SKELETON_ROWS } from '../config/notifications-config';

export function NotificationsSkeleton() {
    return (
        <View aria-busy className="gap-5 pt-8">
            {SKELETON_ROWS.map(row => (
                <View key={row} className="flex-row gap-3.5">
                    <Skeleton className="size-11 rounded-full" />
                    <View className="flex-1 gap-2">
                        <Skeleton className="h-4 w-full rounded-md" />
                        <Skeleton className="h-3 w-16 rounded-md" />
                    </View>
                </View>
            ))}
        </View>
    );
}
