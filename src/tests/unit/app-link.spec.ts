import { resolveAppLink } from '@/shared/lib/app-link/resolve-app-link';

describe('resolveAppLink', () => {
    it('maps each table row, from a path or an app scheme link', () => {
        const links = [
            '/',
            '/events-hub',
            '/events/ufc-300',
            '/fights/516643',
            '/fighters/robert-whittaker-97289',
            '/organizations/ultimate-fighting-championship-20',
            '/explore',
            '/me',
            '/notifications',
            '/leaderboard',
            '/reset-password?token=abc',
            '/verify-email?token=abc',
            '/wrapped/invite',
            '/recap/ufc-300',
        ];
        for (const link of links) {
            expect(resolveAppLink(link)).toBe(link);
        }
        expect(resolveAppLink('greyball-dev://reset-password?token=abc')).toBe(
            '/reset-password?token=abc',
        );
        expect(resolveAppLink('greyball:///events/ufc-300/')).toBe(
            '/events/ufc-300',
        );
    });

    it('opens Home for hosts, other schemes and unknown paths', () => {
        const links = [
            '//evil.example',
            '/\\evil.example',
            'greyball-dev:////evil.example',
            'javascript:alert(1)',
            'https://evil.example/events-hub',
            '/no-such-page',
            '/events/../me',
            '/sign-in?redirect=https://evil.example',
        ];
        for (const link of links) {
            expect(resolveAppLink(link)).toBe('/');
        }
    });

    it('keeps only the query keys the row lists', () => {
        expect(resolveAppLink('/events/ufc-300?tab=fights&x=1')).toBe(
            '/events/ufc-300?tab=fights',
        );
        expect(
            resolveAppLink('/reset-password?token=a%2Bb&redirect=//evil'),
        ).toBe('/reset-password?token=a%2Bb');
        expect(resolveAppLink('/me?token=abc&redirect=/sign-in')).toBe('/me');
    });
});
