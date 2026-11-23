import { formatFightTime } from '@/shared/lib/strings/format-fight-time';

describe('formatFightTime', () => {
    it('formats round and padded time with de-padded minutes', () => {
        expect(formatFightTime(2, '04:59')).toBe('R2 4:59');
    });

    it('keeps a zero minute digit', () => {
        expect(formatFightTime(1, '00:30')).toBe('R1 0:30');
    });

    it('formats round-only stoppages', () => {
        expect(formatFightTime(4, null)).toBe('R4');
        expect(formatFightTime(4, undefined)).toBe('R4');
        expect(formatFightTime(4, '')).toBe('R4');
    });

    it('returns null without a round', () => {
        expect(formatFightTime(null, null)).toBeNull();
        expect(formatFightTime(undefined, '04:59')).toBeNull();
    });

    it('falls back to the raw time when it is not mm:ss', () => {
        expect(formatFightTime(2, 'unknown')).toBe('R2 unknown');
    });

    it('falls back to the raw time when seconds exceed 59', () => {
        expect(formatFightTime(1, '00:60')).toBe('R1 00:60');
        expect(formatFightTime(2, '04:99')).toBe('R2 04:99');
    });
});
