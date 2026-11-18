import type { ErrorBoundaryProps } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/shared/ui/button';
import { Typography } from '@/shared/ui/typography-comp';

// Web global-error.tsx renders Next's error page for status 0. Its "(see the
// browser console ...)" tail is dropped: there is no console on a phone.
const ERROR_TEXT = 'Application error: a client-side exception has occurred.';

// Shown by the root layout in its own place, so the app providers above the
// screens are gone; expo-router's own safe area provider is still there.
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
    const insets = useSafeAreaInsets();

    return (
        <View
            className="bg-background flex-1 items-center justify-center gap-6 px-6"
            style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
        >
            <View>
                <Typography
                    as="h2"
                    variant="small"
                    className="text-center leading-7"
                >
                    {ERROR_TEXT}
                </Typography>
                {__DEV__ ? (
                    <Typography
                        as="p"
                        variant="small"
                        className="text-muted-foreground mt-2 text-center"
                    >
                        {error.message}
                    </Typography>
                ) : null}
            </View>
            <Button onPress={() => void retry()}>Try again</Button>
        </View>
    );
}
