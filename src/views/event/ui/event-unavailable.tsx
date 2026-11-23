import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { OfflineEmptyState } from '@/shared/ui/offline-empty-state';
import { ServerErrorEmptyState } from '@/shared/ui/server-error-empty-state';

import { getErrorCode } from '../lib/get-error-code';

type EventUnavailableProps = {
    offline: boolean;
    error: unknown;
    onRetry: () => void;
};

export function EventUnavailable({
    offline,
    error,
    onRetry,
}: EventUnavailableProps) {
    const router = useRouter();

    return (
        <View className="bg-background flex-1 justify-center">
            {offline ? (
                <OfflineEmptyState
                    onRetry={onRetry}
                    onOpenSaved={() => router.push(routes.saved)}
                />
            ) : (
                <ServerErrorEmptyState
                    errorCode={getErrorCode(error)}
                    onRetry={onRetry}
                />
            )}
        </View>
    );
}
