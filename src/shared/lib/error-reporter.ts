// Stand-in for the web's Sentry calls until crash reporting arrives (GM-501):
// the client decides which errors are reported, a reporter set here sends them.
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
    } catch {
        // A failing reporter must not replace the error the caller handles.
    }
}
