export interface AnalyticsEvent {
    event: string;
    [key: string]: string;
}

export function pushAnalyticsEvent(_payload: AnalyticsEvent): void {}
