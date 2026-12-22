import { type Env, parseEnv } from '@/shared/config/parse-env';

export type { AppVariant } from '@/shared/config/app-variant';
export type { Env } from '@/shared/config/parse-env';

// Each variable is written out as `process.env.EXPO_PUBLIC_*`: Expo inlines
// only that exact form into the bundle.
export const env: Env = parseEnv({
    EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL,
    EXPO_PUBLIC_WEB_ORIGIN: process.env.EXPO_PUBLIC_WEB_ORIGIN,
    EXPO_PUBLIC_APP_VARIANT: process.env.EXPO_PUBLIC_APP_VARIANT,
    EXPO_PUBLIC_DEV_ROUTES: process.env.EXPO_PUBLIC_DEV_ROUTES,
    EXPO_PUBLIC_SENTRY_DSN: process.env.EXPO_PUBLIC_SENTRY_DSN,
});
