import { cn } from '@/shared/lib/class-names/cn';

describe('cn', () => {
    it('keeps the last of two conflicting utilities', () => {
        expect(cn('p-2', 'p-4')).toBe('p-4');
    });

    it('treats every font face utility as one group', () => {
        expect(cn('font-normal', 'font-manrope')).toBe('font-manrope');
        expect(cn('font-manrope', 'font-semibold')).toBe('font-semibold');
        expect(cn('font-medium', 'font-bold-italic')).toBe('font-bold-italic');
    });

    it('keeps greyball-border next to the radius it overrides', () => {
        // Outside cn() so Biome's class sorter keeps this order, the one
        // ported web code passes.
        const override = 'rounded-none greyball-border';

        expect(cn('rounded-md', override)).toBe(override);
    });

    it('reads custom colour names as colours, not sizes', () => {
        expect(cn('text-sm', 'text-xs', 'text-tone-3')).toBe(
            'text-xs text-tone-3',
        );
    });

    it('drops falsy values', () => {
        expect(cn('bg-primary', false, undefined, 'bg-muted')).toBe('bg-muted');
    });
});
