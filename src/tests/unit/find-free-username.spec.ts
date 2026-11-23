import { findFreeUsername } from '@/features/auth-sign-up/lib/find-free-username';

describe('findFreeUsername', () => {
    it('derives the name from the e-mail and keeps it when free', async () => {
        const isAvailable = jest.fn().mockResolvedValue(true);

        const username = await findFreeUsername(
            'Ace.Fan+ufc@example.com',
            isAvailable,
        );

        expect(username).toBe('acefanufc');
        expect(isAvailable).toHaveBeenCalledTimes(1);
    });

    it('adds two digits when the first name is taken', async () => {
        const isAvailable = jest
            .fn()
            .mockResolvedValueOnce(false)
            .mockResolvedValueOnce(true);

        const username = await findFreeUsername(
            'ace@example.com',
            isAvailable,
            () => '42',
        );

        expect(username).toBe('ace42');
    });

    it('gives up after five suffix tries', async () => {
        const isAvailable = jest.fn().mockResolvedValue(false);

        const username = await findFreeUsername(
            'ace@example.com',
            isAvailable,
            () => '42',
        );

        expect(username).toBeNull();
        expect(isAvailable).toHaveBeenCalledTimes(6);
    });
});
