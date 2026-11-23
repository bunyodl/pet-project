export type ErrorReporter = (
    error: unknown,
    context?: Record<string, unknown>,
) => void;

let currentReporter: ErrorReporter | null = null;

export function setErrorReporter(reporter: ErrorReporter | null): void {
    currentReporter = reporter;
}

export function reportError(
    error: unknown,
    context?: Record<string, unknown>,
): void {
    if (!currentReporter) return;

    try {
        currentReporter(error, context);
    } catch {}
}
