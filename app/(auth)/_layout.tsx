import { Stack } from 'expo-router';
import { useResolveClassNames } from 'uniwind';

import { AuthShell } from '@/views/auth-shell';

export default function AuthLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');

    return (
        <AuthShell>
            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor },
                }}
            />
        </AuthShell>
    );
}
