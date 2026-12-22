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
            '/me/achievements',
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

    it('opens Home for unsafe links, Page Not Found for unknown paths', () => {
        const links = [
            '//evil.example',
            '/\\evil.example',
            'greyball-dev:////evil.example',
            'javascript:alert(1)',
            'https://evil.example/events-hub',
            '/events/../me',
        ];
        for (const link of links) {
            expect(resolveAppLink(link)).toBe('/');
        }
        for (const link of ['/no-such-page', '/sign-in?redirect=//evil']) {
            expect(resolveAppLink(link)).toBe('/page-not-found');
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
        expect(resolveAppLink('/verify-email?error=INVALID_TOKEN&x=1')).toBe(
            '/verify-email?error=INVALID_TOKEN',
        );
    });
});
