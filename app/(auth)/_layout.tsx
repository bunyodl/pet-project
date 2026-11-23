import { Stack } from 'expo-router';
import { useResolveClassNames } from 'uniwind';

import { AuthShell } from '@/views/auth-shell';

import { SignedOutOnly } from '@/entities/user';

import { AUTH_GATES } from '@/shared/config/route-gates/auth-gates';
import { renderGatedScreens } from '@/shared/config/route-gates/render-gated-screens';

export default function AuthLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');

    return (
        <SignedOutOnly>
            <AuthShell>
                <Stack
                    screenOptions={{
                        animation: 'none',
                        headerShown: false,
                        contentStyle: { backgroundColor },
                    }}
                >
                    {renderGatedScreens(AUTH_GATES)}
                </Stack>
            </AuthShell>
        </SignedOutOnly>
    );
}
