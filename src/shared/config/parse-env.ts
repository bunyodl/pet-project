import { z } from 'zod';

import type { AppVariant } from './app-variant';
import {
    apiUrl,
    appVariant,
    devRoutes,
    sentryDsn,
    webOrigin,
} from './env-fields';
import { hostOf } from './https-url';

export interface Env {
    EXPO_PUBLIC_API_URL: string;
    EXPO_PUBLIC_WEB_ORIGIN: string;
    EXPO_PUBLIC_APP_VARIANT: AppVariant;
    EXPO_PUBLIC_DEV_ROUTES: boolean;
    EXPO_PUBLIC_SENTRY_DSN: string | undefined;
}

const PRODUCTION_API_HOST = 'api.greyball.com';

function variantIsValid(
    issues: readonly { path?: readonly PropertyKey[] }[],
): boolean {
    return issues.every(issue => issue.path?.[0] !== 'EXPO_PUBLIC_APP_VARIANT');
}

const envSchema = z
    .object({
        EXPO_PUBLIC_API_URL: apiUrl,
        EXPO_PUBLIC_WEB_ORIGIN: webOrigin,
        EXPO_PUBLIC_APP_VARIANT: appVariant,
        EXPO_PUBLIC_DEV_ROUTES: devRoutes,
        EXPO_PUBLIC_SENTRY_DSN: sentryDsn,
    })
    .superRefine(
        (env, ctx) => {
            const variant = env.EXPO_PUBLIC_APP_VARIANT;
            if (
                variant !== 'production' &&
                hostOf(env.EXPO_PUBLIC_API_URL) === PRODUCTION_API_HOST
            ) {
                ctx.addIssue({
                    code: 'custom',
                    path: ['EXPO_PUBLIC_API_URL'],
                    message: `must not point at production in the ${variant} variant`,
                });
            }
            if (
                variant !== 'development' &&
                env.EXPO_PUBLIC_DEV_ROUTES === true
            ) {
                ctx.addIssue({
                    code: 'custom',
                    path: ['EXPO_PUBLIC_DEV_ROUTES'],
                    message: `is not allowed in the ${variant} variant`,
                });
            }
        },
        {
            when: payload => variantIsValid(payload.issues),
        },
    );

export function parseEnv(raw: Record<string, string | undefined>): Env {
    const result = envSchema.safeParse(raw);
    if (result.success) {
        return result.data;
    }
    const problems = result.error.issues.map(
        issue => `${issue.path.join('.')} ${issue.message}`,
    );
    throw new Error(`Invalid environment: ${problems.join('; ')}`);
}
