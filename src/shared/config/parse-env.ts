import { z } from 'zod';

export const APP_VARIANTS = ['development', 'preview', 'production'] as const;

export type AppVariant = (typeof APP_VARIANTS)[number];

export interface Env {
    EXPO_PUBLIC_API_URL: string;
    EXPO_PUBLIC_WEB_ORIGIN: string;
    EXPO_PUBLIC_APP_VARIANT: AppVariant;
    EXPO_PUBLIC_DEV_ROUTES: boolean;
}

const PRODUCTION_API_HOST = 'api.greyball.com';

// Patterns instead of z.url(): URL parsing accepts what these settings must
// not hold (a path on the origin, a query, user info, an upper-case host).
const HTTPS_URL =
    /^https:\/\/([a-z0-9-]+(?:\.[a-z0-9-]+)+)(?::\d{1,5})?(?:\/[^\s?#]*)?$/;
const HTTPS_ORIGIN = /^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d{1,5})?$/;

function hostOf(url: unknown): string | undefined {
    return typeof url === 'string' ? HTTPS_URL.exec(url)?.[1] : undefined;
}

function isMissing(input: unknown): boolean {
    return input === undefined || input === '';
}

const apiUrl = z
    .string({ error: 'is required' })
    .regex(HTTPS_URL, {
        error: issue =>
            isMissing(issue.input)
                ? 'is required'
                : 'must be an https:// URL without a query or fragment',
    })
    .transform(url => url.replace(/\/+$/, ''));

const webOrigin = z.string({ error: 'is required' }).regex(HTTPS_ORIGIN, {
    error: issue =>
        isMissing(issue.input)
            ? 'is required'
            : 'must be a bare https:// origin (no path, query or trailing slash)',
});

const appVariant = z.enum(APP_VARIANTS, {
    error: issue =>
        isMissing(issue.input)
            ? 'is required'
            : 'must be development, preview or production',
});

const devRoutes = z
    .enum(['', '0', '1'], { error: 'must be 1, 0 or unset' })
    .optional()
    .transform(value => value === '1');

const envSchema = z
    .object({
        EXPO_PUBLIC_API_URL: apiUrl,
        EXPO_PUBLIC_WEB_ORIGIN: webOrigin,
        EXPO_PUBLIC_APP_VARIANT: appVariant,
        EXPO_PUBLIC_DEV_ROUTES: devRoutes,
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
            // Both rules depend on the variant only; run them even when another
            // variable failed, so one error lists every problem.
            when: payload =>
                payload.issues.every(
                    issue => issue.path?.[0] !== 'EXPO_PUBLIC_APP_VARIANT',
                ),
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
