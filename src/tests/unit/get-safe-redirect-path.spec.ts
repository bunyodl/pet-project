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

    it('keeps the query of an internal path', () => {
        expect(getSafeRedirectPath('/events-hub?tab=past')).toBe('/events-hub?tab=past');
    });

    it.each([
        ['a dot-dot segment', '/me/../settings'],
        ['a dot segment', '/./events-hub'],
        ['a backslash after the first character', '/events\\evil.com'],
        ['a space', '/events hub'],
        ['a control character', '/events\nhub'],
        ['a delete character', '/events\u007fhub'],
    ])('returns / for a path with %s', (_label, path) => {
        expect(getSafeRedirectPath(path)).toBe('/');
    });
});
