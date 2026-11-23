import { Stack } from 'expo-router';
import { useResolveClassNames } from 'uniwind';

import { AuthShell } from '@/views/auth-shell';

import { SignedOutOnly } from '@/entities/user';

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
                />
            </AuthShell>
        </SignedOutOnly>
    );
}
