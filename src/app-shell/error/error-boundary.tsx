import type { ErrorBoundaryProps } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { captureError } from '@/shared/lib/crash-reporting/crash-reporting';
import { Button } from '@/shared/ui/button';
import { Typography } from '@/shared/ui/typography-comp';

const ERROR_TEXT = 'Application error: a client-side exception has occurred.';

// Rendered outside the app providers; only expo-router's own safe area provider wraps it.
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
    const insets = useSafeAreaInsets();
    const reference = captureError(error, { boundary: 'root' });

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
                {reference ? (
                    <Typography
                        as="p"
                        variant="small"
                        className="text-muted-foreground mt-2 text-center"
                    >
                        {`Ref ${reference}`}
                    </Typography>
                ) : null}
            </View>
            <Button onPress={() => void retry()}>Try again</Button>
        </View>
    );
}
