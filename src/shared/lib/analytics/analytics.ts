import type {
    AnalyticsEventName,
    AnalyticsPayload,
    ScreenName,
} from './events';

export interface AnalyticsProvider {
    track<N extends AnalyticsEventName>(
        name: N,
        payload: AnalyticsPayload<N>,
    ): void;
    screen(name: ScreenName): void;
    identify?(userId: string): void;
    reset?(): void;
}

type AnalyticsEvent = {
    [N in AnalyticsEventName]: { name: N; payload: AnalyticsPayload<N> };
}[AnalyticsEventName];

const noopProvider: AnalyticsProvider = {
    track() {},
    screen() {},
};

let currentProvider = noopProvider;

export function setAnalyticsProvider(provider: AnalyticsProvider | null) {
    currentProvider = provider ?? noopProvider;
}

function send(event: AnalyticsEvent) {
    if (event.name === 'screen_view') {
        currentProvider.screen(event.payload.name);
    } else {
        currentProvider.track(event.name, event.payload);
    }
}

export function track<N extends AnalyticsEventName>(
    name: N,
    payload: AnalyticsPayload<N>,
): void {
    try {
        send({ name, payload } as AnalyticsEvent);
    } catch {}
}
