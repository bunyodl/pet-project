import { encodePathSegment } from '@/shared/lib/urls/encode-path-segment';

describe('encodePathSegment', () => {
    it('keeps a plain slug unchanged', () => {
        expect(encodePathSegment('conor-mcgregor')).toBe('conor-mcgregor');
    });

    it('encodes a space', () => {
        expect(encodePathSegment('ufc 300')).toBe('ufc%20300');
    });

    it('does not double-encode an already-encoded value', () => {
        expect(encodePathSegment('ufc%20300')).toBe('ufc%20300');
    });

    it('encodes a malformed % sequence instead of throwing', () => {
        expect(encodePathSegment('100%')).toBe('100%25');
        expect(encodePathSegment('%E0%A4%A')).toBe('%25E0%25A4%25A');
    });
});
