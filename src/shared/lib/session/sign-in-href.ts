import type { Href } from 'expo-router';

import { withRedirect } from '@/shared/utils/with-redirect';

// The sign-in route is not in the typed route list yet.
export function signInHref(returnTo: string): Href {
    return withRedirect('/sign-in', returnTo) as Href;
}
