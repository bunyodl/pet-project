import { getValidImageSrc } from '@/shared/lib/images/get-valid-image-src';

describe('getValidImageSrc', () => {
    it('returns null for null', () => {
        expect(getValidImageSrc(null)).toBeNull();
    });

    it('returns null for undefined', () => {
        expect(getValidImageSrc(undefined)).toBeNull();
    });

    it('returns null for empty string', () => {
        expect(getValidImageSrc('')).toBeNull();
    });

    it('returns null for whitespace-only string', () => {
        expect(getValidImageSrc('   ')).toBeNull();
        expect(getValidImageSrc('\t\n')).toBeNull();
    });

    it('returns relative path as-is when it starts with /', () => {
        expect(getValidImageSrc('/logo.svg')).toBe('/logo.svg');
        expect(getValidImageSrc('/path/to/image.png')).toBe(
            '/path/to/image.png',
        );
    });

    it('returns valid https URL as-is', () => {
        const url = 'https://example.com/image.png';
        expect(getValidImageSrc(url)).toBe(url);
    });

    it('normalizes http to https for remote URLs', () => {
        expect(getValidImageSrc('http://example.com/pic.jpg')).toBe(
            'https://example.com/pic.jpg',
        );
    });

    it('returns null for invalid URL string', () => {
        expect(getValidImageSrc('not-a-url')).toBeNull();
        expect(getValidImageSrc('://missing-host')).toBeNull();
    });

    it('returns null for non-http(s) schemes', () => {
        expect(getValidImageSrc('ftp://example.com/file.png')).toBeNull();
        expect(getValidImageSrc('mailto:test@example.com')).toBeNull();
    });

    it('trims whitespace around valid input', () => {
        expect(getValidImageSrc('  /logo.svg  ')).toBe('/logo.svg');
        expect(getValidImageSrc('  https://example.com/img.png  ')).toBe(
            'https://example.com/img.png',
        );
    });
});
