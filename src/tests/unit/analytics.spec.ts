import {
    type AnalyticsProvider,
    setAnalyticsProvider,
    track,
} from '@/shared/lib/analytics/analytics';
import { toScreenName } from '@/shared/lib/analytics/screen-name';

function fakeProvider(): AnalyticsProvider & {
    track: jest.Mock;
    screen: jest.Mock;
} {
    return { track: jest.fn(), screen: jest.fn() };
}

afterEach(() => setAnalyticsProvider(null));

describe('analytics seam', () => {
    it('does nothing with the default provider', () => {
        expect(() => track('sign_in', { method: 'email' })).not.toThrow();
    });

    it('hands a typed event to the registered provider', () => {
        const provider = fakeProvider();
        setAnalyticsProvider(provider);

        track('pick_submit', { event_id: 7, bout_id: 42, method: 'KO/TKO' });
        track('screen_view', { name: '/events/[eventSlug]' });

        expect(provider.track).toHaveBeenCalledWith('pick_submit', {
            event_id: 7,
            bout_id: 42,
            method: 'KO/TKO',
        });
        expect(provider.screen).toHaveBeenCalledWith('/events/[eventSlug]');
    });

    it('keeps a throwing provider away from the caller', () => {
        const provider = fakeProvider();
        provider.track.mockImplementation(() => {
            throw new Error('provider down');
        });
        setAnalyticsProvider(provider);

        expect(() => track('follow', { kind: 'fighter' })).not.toThrow();
    });

    it('names a screen by its route without groups or slug values', () => {
        expect(toScreenName(['(site)', 'events', '[eventSlug]'])).toBe(
            '/events/[eventSlug]',
        );
    });
});
