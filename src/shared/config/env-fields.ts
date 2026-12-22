import { z } from 'zod';

import { APP_VARIANTS } from './app-variant';
import { HTTPS_ORIGIN, HTTPS_URL } from './https-url';

function isMissing(input: unknown): boolean {
    return input === undefined || input === '';
}

export const apiUrl = z
    .string({ error: 'is required' })
    .regex(HTTPS_URL, {
        error: issue =>
            isMissing(issue.input)
                ? 'is required'
                : 'must be an https:// URL without a query or fragment',
    })
    .transform(url => url.replace(/\/+$/, ''));

export const webOrigin = z
    .string({ error: 'is required' })
    .regex(HTTPS_ORIGIN, {
        error: issue =>
            isMissing(issue.input)
                ? 'is required'
                : 'must be a bare https:// origin (no path, query or trailing slash)',
    });

export const appVariant = z.enum(APP_VARIANTS, {
    error: issue =>
        isMissing(issue.input)
            ? 'is required'
            : 'must be development, preview or production',
});

export const devRoutes = z
    .enum(['', '0', '1'], { error: 'must be 1, 0 or unset' })
    .optional()
    .transform(value => value === '1');

const SENTRY_DSN =
    /^https:\/\/[a-z0-9]+@[a-z0-9.-]+(?::\d{1,5})?(?:\/[^\s?#]*)?\/\d+$/;

export const sentryDsn = z
    .union([
        z.literal(''),
        z.string().regex(SENTRY_DSN, {
            error: 'must be a Sentry DSN (https://<key>@<host>/<project id>)',
        }),
    ])
    .optional()
    .transform(value => (value === '' ? undefined : value));
