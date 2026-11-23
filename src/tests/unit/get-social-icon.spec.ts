import { getSocialIcon } from '@/shared/lib/social/get-social-icon';

const DEFAULT_ICON = 'placeholder';

describe('getSocialIcon', () => {
    it.each([
        'X',
        'x',
        'Twitter',
        'TWITTER',
        '  X  ',
        'X (Twitter)',
        'Twitter/X',
        'twitter.com',
    ])('maps "%s" to the X icon', name => {
        expect(getSocialIcon(name)).toBe('x');
    });

    it.each(['Fox Sports', 'HBO Max', 'Xbox', 'Netflix'])(
        'does not map "%s" to the X icon',
        name => {
            expect(getSocialIcon(name)).toBe(DEFAULT_ICON);
        },
    );

    it.each(['UFC Fight Pass', 'Tickets', 'Buy Ticket'])(
        'maps "%s" to the tickets icon',
        name => {
            expect(getSocialIcon(name)).toBe('tickets');
        },
    );

    it.each([
        ['Facebook', 'facebook'],
        ['Instagram', 'instagram'],
        ['YouTube', 'youtube'],
        ['TikTok', 'tiktok'],
        ['Website', 'website'],
    ])('maps "%s" to its icon', (name, icon) => {
        expect(getSocialIcon(name)).toBe(icon);
    });

    it('falls back to the placeholder for unknown platforms', () => {
        expect(getSocialIcon('Some Platform')).toBe(DEFAULT_ICON);
        expect(getSocialIcon('')).toBe(DEFAULT_ICON);
    });
});
