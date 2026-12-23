import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';

import { routes } from '@/shared/config/routes';

import { useSignedInOnArrival } from '../model/hooks/use-session-guards';

export function SignedOutOnly({ children }: { children: ReactNode }) {
    const signedInOnArrival = useSignedInOnArrival();

    if (signedInOnArrival) {
        return <Redirect href={routes.home} />;
    }
    return children;
}
