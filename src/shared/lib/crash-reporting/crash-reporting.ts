import { Platform } from 'react-native';

import { env } from '@/shared/config/env';
import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';

type SentryAdapter = typeof import('./sentry-adapter');

let adapter: SentryAdapter | null | undefined;
const references = new WeakMap<object, string | null>();

export function isCrashReportingOn(): boolean {
    return (
        Platform.OS !== 'web' &&
        isFeatureEnabled('crashReporting') &&
        env.EXPO_PUBLIC_SENTRY_DSN !== undefined
    );
}

function loadSentryOnFirstUse(dsn: string): SentryAdapter | null {
    try {
        const loaded = require('./sentry-adapter') as SentryAdapter;
        loaded.startSentry({ dsn, variant: env.EXPO_PUBLIC_APP_VARIANT });
        return loaded;
    } catch {
        return null;
    }
}

function getAdapter(): SentryAdapter | null {
    if (adapter !== undefined) {
        return adapter;
    }
    const dsn = env.EXPO_PUBLIC_SENTRY_DSN;
    if (!isCrashReportingOn() || dsn === undefined) {
        return null;
    }
    adapter = loadSentryOnFirstUse(dsn);
    return adapter;
}

function send(
    sentry: SentryAdapter,
    error: unknown,
    context: Record<string, unknown> | undefined,
): string | null {
    try {
        return sentry.sendError(error, context);
    } catch {
        return null;
    }
}

export function captureError(error: unknown, context?: Record<string, unknown>): string | null {
    const sentry = getAdapter();
    if (!sentry) {
        return null;
    }
    if (typeof error !== 'object' || error === null) {
        return send(sentry, error, context);
    }
    const known = references.get(error);
    if (known !== undefined) {
        return known;
    }
    const reference = send(sentry, error, context);
    references.set(error, reference);
    return reference;
}

export function setCrashUser(id: string | null): void {
    try {
        getAdapter()?.setUserId(id);
    } catch {}
}

export function setCrashRoute(path: string): void {
    try {
        getAdapter()?.setRoute(path);
    } catch {}
}

export function afterCrashReportsSaved(then: () => void): void {
    const sentry = getAdapter();
    if (!sentry) {
        then();
        return;
    }
    sentry
        .flushReports()
        .catch(() => undefined)
        .finally(then);
}
