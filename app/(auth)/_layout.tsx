import { Stack, useSegments } from 'expo-router';
import { useState } from 'react';
import { useResolveClassNames } from 'uniwind';

import { VERIFY_EMAIL_SEGMENT } from '@/app-shell/config/route-segments';
import { GatedOffExit } from '@/app-shell/navigation/gated-off-exit';

import { AuthShell } from '@/views/auth-shell';

import { SignedOutOnly } from '@/entities/user';

import { AUTH_GATES } from '@/shared/config/route-gates/auth-gates';
import { renderGatedScreens } from '@/shared/config/route-gates/render-gated-screens';

export default function AuthLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');
    const segments: string[] = useSegments();
    const [openedOnVerifyEmail] = useState(segments.includes(VERIFY_EMAIL_SEGMENT));

    const content = (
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
    );

    return (
        <GatedOffExit gates={AUTH_GATES}>
            {openedOnVerifyEmail ? content : <SignedOutOnly>{content}</SignedOutOnly>}
        </GatedOffExit>
    );
}
