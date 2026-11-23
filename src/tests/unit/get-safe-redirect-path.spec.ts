import { getSafeRedirectPath } from '@/shared/lib/urls/get-safe-redirect-path';

describe('getSafeRedirectPath', () => {
    it('returns / for null', () => {
        expect(getSafeRedirectPath(null)).toBe('/');
    });

    it('returns internal paths unchanged', () => {
        expect(getSafeRedirectPath('/events-hub')).toBe('/events-hub');
    });

    it('returns / for protocol-relative paths with double slash', () => {
        expect(getSafeRedirectPath('//evil.com')).toBe('/');
    });

    it('returns / for backslash protocol-relative paths', () => {
        expect(getSafeRedirectPath('/\\evil.com')).toBe('/');
    });

    it('returns / for absolute external URLs', () => {
        expect(getSafeRedirectPath('https://evil.com')).toBe('/');
    });

    it('returns / for paths not starting with /', () => {
        expect(getSafeRedirectPath('evil.com')).toBe('/');
    });
});
