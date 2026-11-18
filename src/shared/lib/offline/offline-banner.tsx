import { Text, View } from 'react-native';

import { useIsOnline } from '@/shared/lib/offline/require-online';

export const OFFLINE_BANNER_MESSAGE = "You're offline. Showing saved content.";

export function OfflineBanner() {
    const online = useIsOnline();
    if (online) {
        return null;
    }
    return (
        <View
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
            className="bg-foreground w-full px-4 py-2"
        >
            <Text className="text-background text-center text-sm font-medium">
                {OFFLINE_BANNER_MESSAGE}
            </Text>
        </View>
    );
}
