import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';

import type { PendingSignIn } from '@/shared/api/mock/sign-in-code/sign-in-code';
import { routes } from '@/shared/config/routes';

import { usePendingSignIn } from '../model/hooks/use-pending-sign-in';

interface SignInCodeGateProps {
    children: (pending: PendingSignIn) => ReactNode;
}

export function SignInCodeGate({ children }: SignInCodeGateProps) {
    const pending = usePendingSignIn();
    if (pending === null) {
        return <Redirect href={routes.signIn()} />;
    }
    return children(pending);
}
