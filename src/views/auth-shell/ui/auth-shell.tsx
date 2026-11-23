import type { ReactNode } from 'react';
import { View } from 'react-native';

import { OfflineBanner } from '@/shared/ui/offline-banner';

export function AuthShell({ children }: { children: ReactNode }) {
    return (
        <View className="bg-background pt-safe flex-1">
            <OfflineBanner />
            <View className="flex-1">{children}</View>
        </View>
    );
}
