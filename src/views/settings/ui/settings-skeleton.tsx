import { View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

export function SettingsSkeleton() {
    return (
        <View aria-busy className="gap-6">
            <Skeleton className="h-28 w-full rounded-xl" />
            <Skeleton className="h-56 w-full rounded-xl" />
            <Skeleton className="h-28 w-full rounded-xl" />
        </View>
    );
}
