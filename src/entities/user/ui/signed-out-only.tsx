import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';

import { useSignedInOnArrival } from '@/shared/lib/session/use-session-guards';

/** Sign-in, sign-up, forgot password: a visitor signed in on arrival leaves. */
export function SignedOutOnly({ children }: { children: ReactNode }) {
    const signedInOnArrival = useSignedInOnArrival();

    if (signedInOnArrival) return <Redirect href="/" />;
    return children;
}
