export interface AnalyticsEvent {
    event: string;
    [key: string]: string;
}

// Sends nothing yet: real analytics arrive in milestone 5.
export function pushAnalyticsEvent(_payload: AnalyticsEvent): void {}
