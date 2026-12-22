import type { ErrorBoundaryProps } from 'expo-router';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ServerErrorView } from '@/widgets/server-error';

import { captureError } from '@/shared/lib/crash-reporting/crash-reporting';
import { Toaster } from '@/shared/ui/sonner';

// Rendered outside the app providers (no Toaster there); only expo-router's own safe area provider wraps it.
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
    const insets = useSafeAreaInsets();
    captureError(error, { boundary: 'root' });

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <View
                className="bg-background flex-1"
                style={{ paddingBottom: insets.bottom }}
            >
                <ServerErrorView error={error} onRetry={() => void retry()} />
            </View>
            <Toaster />
        </GestureHandlerRootView>
    );
}
