import { compareDateOnly } from '@/shared/utils/date-only/compare-date-only';
import { formatDateOnly } from '@/shared/utils/date-only/format-date-only';
import { getDateOnlyParts } from '@/shared/utils/date-only/get-date-only-parts';
import { parseDateOnly } from '@/shared/utils/date-only/parse-date-only';

describe('date-only helpers', () => {
    it('parses YYYY-MM-DD as the same local calendar day', () => {
        const date = parseDateOnly('2026-04-30');

        expect(date).not.toBeNull();
        expect(date?.getFullYear()).toBe(2026);
        expect(date?.getMonth()).toBe(3);
        expect(date?.getDate()).toBe(30);
    });

    it('handles New Year without shifting into the previous year', () => {
        const date = parseDateOnly('2026-01-01');

        expect(date).not.toBeNull();
        expect(date?.getFullYear()).toBe(2026);
        expect(date?.getMonth()).toBe(0);
        expect(date?.getDate()).toBe(1);
    });

    it('rejects invalid or malformed values', () => {
        expect(parseDateOnly('2026-02-30')).toBeNull();
        expect(parseDateOnly('2026-04-30abc')).toBeNull();
        expect(parseDateOnly('2026-04-30Tbad')).toBeNull();
        expect(parseDateOnly('04/30/2026')).toBeNull();
        expect(parseDateOnly(null)).toBeNull();
        expect(parseDateOnly(undefined)).toBeNull();
    });

    it('extracts stable date parts for badges', () => {
        expect(getDateOnlyParts('2026-04-30')).toEqual({
            year: 2026,
            month: 'Apr',
            day: 30,
        });
    });

    it('formats date-only values without timezone drift', () => {
        expect(formatDateOnly('2026-04-30')).toBe('April 30, 2026');
    });

    it('compares date-only values by calendar date', () => {
        expect(compareDateOnly('2026-04-30', '2026-05-01')).toBeLessThan(0);
        expect(compareDateOnly('2026-05-01', '2026-04-30')).toBeGreaterThan(0);
        expect(compareDateOnly('2026-04-30', '2026-04-30')).toBe(0);
    });
});
