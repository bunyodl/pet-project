import type { Href } from 'expo-router';

import { withRedirect } from '@/shared/lib/urls/with-redirect';

// The sign-in route is not in expo-router's typed route list yet.
export function signInHref(returnTo: string): Href {
    return withRedirect('/sign-in', returnTo) as Href;
}
