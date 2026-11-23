import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { useCurrentPath } from '@/shared/hooks/use-current-path';
import { signInHref } from '@/shared/lib/session/sign-in-href';
import { useSessionPageState } from '@/shared/lib/session/use-session-guards';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

interface SessionGateProps {
    children: ReactNode;
    /** Only signed-in visitors see the children; the rest pass through. */
    required: boolean;
    /** Shown while the session check runs, e.g. the page's skeleton. */
    fallback?: ReactNode;
}

export function SessionGate({
    children,
    required,
    fallback = null,
}: SessionGateProps) {
    const { state, retry } = useSessionPageState();
    const currentPath = useCurrentPath();

    if (!required || state === 'signed-in') return children;
    if (state === 'signed-out') {
        return <Redirect href={signInHref(currentPath)} />;
    }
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
