import {
    NOTIFICATION_URL_MAX_LENGTH,
    resolveNotificationPath,
} from '@/features/push-notifications/lib/notification-path';

describe('resolveNotificationPath', () => {
    it('returns the in-app route for an in-app path', () => {
        expect(resolveNotificationPath({ url: '/events/ufc-300' })).toBe(
            '/events/ufc-300',
        );
        expect(resolveNotificationPath({ url: '/recap/ufc-300/' })).toBe(
            '/recap/ufc-300',
        );
    });

    it('rejects external links and paths over the length limit', () => {
        const tooLong = `/events/${'a'.repeat(NOTIFICATION_URL_MAX_LENGTH)}`;
        for (const url of [
            'https://evil.example/events/ufc-300',
            '//evil.example/events/ufc-300',
            tooLong,
        ]) {
            expect(resolveNotificationPath({ url })).toBeNull();
        }
    });

    it('rejects data that is not an object with a url', () => {
        for (const data of [null, '/events/ufc-300', 42, { url: 7 }]) {
            expect(resolveNotificationPath(data)).toBeNull();
        }
    });
});
