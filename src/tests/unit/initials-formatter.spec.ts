import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

describe('initialsFormatter', () => {
    it('takes the first letter of each word', () => {
        expect(initialsFormatter('John Doe')).toBe('JD');
    });

    it('returns one letter for a single word', () => {
        expect(initialsFormatter('Oscar')).toBe('O');
    });

    it('returns an empty string for an empty value', () => {
        expect(initialsFormatter('')).toBe('');
    });

    it('keeps the first two letters of three words', () => {
        expect(initialsFormatter('Jon Bones Jones')).toBe('JB');
    });

    it('skips the empty word of a double space', () => {
        expect(initialsFormatter('John  Doe')).toBe('JD');
    });

    it('uppercases the initials', () => {
        expect(initialsFormatter('bruce lee')).toBe('BL');
    });
});
