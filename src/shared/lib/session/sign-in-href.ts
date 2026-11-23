import type { Href } from 'expo-router';

import { routes } from '@/shared/config/routes';

export function signInHref(returnTo: string): Href {
    return routes.signIn(returnTo);
}
