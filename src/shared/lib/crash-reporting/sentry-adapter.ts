import * as Sentry from '@sentry/react-native';

import { scrubBreadcrumb, scrubData, scrubEvent } from './scrub';

export interface SentryStart {
    dsn: string;
    variant: string;
}

const REFERENCE_TAG = 'reference';
const FLUSH_TIMEOUT_MS = 2000;

function toReference(eventId: string): string {
    const head = eventId.slice(0, 6).toUpperCase();
    return `${head.slice(0, 4)}-${head.slice(4)}`;
}

export function startSentry({ dsn, variant }: SentryStart): void {
    Sentry.init({
        dsn,
        environment: variant,
        sendDefaultPii: false,
        sendClientReports: false,
        enableAutoSessionTracking: false,
        enableAutoBreadcrumbTracking: false,
        enableNetworkBreadcrumbs: false,
        attachScreenshot: false,
        attachViewHierarchy: false,
        integrations: [
            Sentry.reactNativeErrorHandlersIntegration({
                onerror: false,
                onunhandledrejection: false,
            }),
            Sentry.breadcrumbsIntegration({ console: false }),
        ],
        beforeBreadcrumb: scrubBreadcrumb,
        beforeSend: event => {
            const scrubbed = scrubEvent(event);
            if (scrubbed.event_id) {
                scrubbed.tags = {
                    ...scrubbed.tags,
                    [REFERENCE_TAG]: toReference(scrubbed.event_id),
                };
            }
            return scrubbed;
        },
    });
}

export function sendError(
    error: unknown,
    context: Record<string, unknown> | undefined,
): string {
    return toReference(
        Sentry.captureException(error, { extra: scrubData(context) }),
    );
}

export function setUserId(id: string | null): void {
    Sentry.setUser(id === null ? null : { id });
}

export function setRoute(path: string): void {
    Sentry.setTag('route', path);
}

export async function flushReports(): Promise<void> {
    await Sentry.getClient()?.flush(FLUSH_TIMEOUT_MS);
}
