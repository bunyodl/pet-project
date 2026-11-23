import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

export function NotificationSettingsSkeleton() {
    return (
        <View aria-busy className="gap-6">
            <Skeleton className="h-16 w-full rounded-xl" />
            <Skeleton className="h-32 w-full rounded-xl" />
            <Skeleton className="h-48 w-full rounded-xl" />
        </View>
    );
}
