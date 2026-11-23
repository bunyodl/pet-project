import { withRedirect } from '@/shared/lib/urls/with-redirect';

describe('withRedirect', () => {
    it('returns the target alone when the current path is home', () => {
        expect(withRedirect('/sign-in', '/')).toBe('/sign-in');
    });

    it('adds the current path as the redirect parameter', () => {
        expect(withRedirect('/sign-in', '/events-hub')).toBe(
            '/sign-in?redirect=%2Fevents-hub',
        );
    });

    it('adds a leading slash to a path without one', () => {
        expect(withRedirect('/sign-in', 'events-hub')).toBe(
            '/sign-in?redirect=%2Fevents-hub',
        );
    });

    it('joins with & when the target already has a query', () => {
        expect(withRedirect('/sign-in?tab=email', '/events-hub')).toBe(
            '/sign-in?tab=email&redirect=%2Fevents-hub',
        );
    });
});
