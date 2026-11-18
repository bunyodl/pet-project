import type { ReactNode } from 'react';
import { View } from 'react-native';

import {
    useRedirectIfSignedIn,
    useRequireSessionPage,
} from '@/shared/lib/session/use-session-guards';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

interface RequireSessionProps {
    children: ReactNode;
    /** Shown while the session check runs, e.g. the page's skeleton. */
    fallback?: ReactNode;
}

export function RequireSession({
    children,
    fallback = null,
}: RequireSessionProps) {
    const { state, retry } = useRequireSessionPage();

    if (state === 'signed-in') return children;
    if (state === 'pending') return fallback;

    return (
        <View className="flex-col items-center gap-4 py-24">
            <Text className="text-center">
                We couldn't check your session. Please try again.
            </Text>
            <Button onPress={retry}>Try again</Button>
        </View>
    );
}

export function RedirectIfSignedIn({ children }: { children: ReactNode }) {
    useRedirectIfSignedIn();

    return children;
}
