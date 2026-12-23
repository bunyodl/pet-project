const PRIVATE_KEY = /token|cookie|password|authorization|email/i;
const QUERY_AFTER_URL_OR_PATH = /((?:https?:\/\/|\/)[^\s?#"'<>]*)[?#][^\s"'<>]*/g;
const MAX_DEPTH = 8;
const TOO_DEEP = '[too deep]';

export interface CrashBreadcrumb {
    message?: string;
    data?: Record<string, unknown>;
}

export interface CrashEvent {
    message?: string;
    exception?: { values?: { value?: string }[] };
    breadcrumbs?: CrashBreadcrumb[];
    extra?: Record<string, unknown>;
    request?: unknown;
    user?: { id?: string | number };
}

export function stripUrlQueries(text: string): string;
export function stripUrlQueries(text: string | undefined): string | undefined;
export function stripUrlQueries(text: string | undefined): string | undefined {
    return text?.replace(QUERY_AFTER_URL_OR_PATH, '$1');
}

function scrubValue(value: unknown, depth: number): unknown {
    if (typeof value === 'string') {
        return stripUrlQueries(value);
    }
    if (typeof value !== 'object' || value === null) {
        return value;
    }
    if (depth >= MAX_DEPTH) {
        return TOO_DEEP;
    }
    if (Array.isArray(value)) {
        return value.map(item => scrubValue(item, depth + 1));
    }
    return scrubRecord(value, depth);
}

function scrubRecord(record: object, depth: number): Record<string, unknown> {
    return Object.fromEntries(
        Object.entries(record)
            .filter(([key]) => !PRIVATE_KEY.test(key))
            .map(([key, item]) => [key, scrubValue(item, depth + 1)]),
    );
}

export function scrubData(
    data: Record<string, unknown> | undefined,
): Record<string, unknown> | undefined {
    return data && scrubRecord(data, 0);
}

export function scrubBreadcrumb<T extends CrashBreadcrumb>(breadcrumb: T): T {
    return {
        ...breadcrumb,
        message: stripUrlQueries(breadcrumb.message),
        data: scrubData(breadcrumb.data),
    };
}

export function scrubEvent<T extends CrashEvent>(event: T): T {
    const userId = event.user?.id;
    return {
        ...event,
        message: stripUrlQueries(event.message),
        exception: event.exception && {
            ...event.exception,
            values: event.exception.values?.map(item => ({
                ...item,
                value: stripUrlQueries(item.value),
            })),
        },
        breadcrumbs: event.breadcrumbs?.map(scrubBreadcrumb),
        extra: scrubData(event.extra),
        request: undefined,
        user: userId === undefined ? undefined : { id: userId },
    };
}
