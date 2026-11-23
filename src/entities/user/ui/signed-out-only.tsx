import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';

import { useSignedInOnArrival } from '@/shared/hooks/use-session-guards';

export function SignedOutOnly({ children }: { children: ReactNode }) {
    const signedInOnArrival = useSignedInOnArrival();

    if (signedInOnArrival) return <Redirect href="/" />;
    return children;
}
