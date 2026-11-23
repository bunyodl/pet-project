import { formatCompactDateTime } from '@/features/search-results/lib/date-formatters';

// Only the month token comes from Intl (`toLocaleDateString`); the
// separators, the hour and AM/PM are built by the function itself, so the
// whole string is asserted.
describe('formatCompactDateTime', () => {
    it('shows a whole hour without minutes', () => {
        expect(formatCompactDateTime('2025-09-20', '18:00:00')).toBe(
            'Sep 20, 2025 · 6PM (your time)',
        );
    });

    it('pads the day and shows minutes when they are not zero', () => {
        expect(formatCompactDateTime('2025-09-05', '09:30:00')).toBe(
            'Sep 05, 2025 · 9:30AM (your time)',
        );
    });

    it('shows midnight as 12AM', () => {
        expect(formatCompactDateTime('2025-09-20', '00:00:00')).toBe(
            'Sep 20, 2025 · 12AM (your time)',
        );
    });

    it('shows noon as 12PM', () => {
        expect(formatCompactDateTime('2025-09-20', '12:00:00')).toBe(
            'Sep 20, 2025 · 12PM (your time)',
        );
    });

    it('returns Date TBA without a date or a time', () => {
        expect(formatCompactDateTime(null, '18:00:00')).toBe('Date TBA');
        expect(formatCompactDateTime('2025-09-20', null)).toBe('Date TBA');
    });
});
