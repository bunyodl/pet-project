import { exists } from '@/features/profile-settings/lib/exists';
import { includes } from '@/features/profile-settings/lib/includes';

import { getOrdinalSuffix } from '@/entities/fighter/lib/get-ordinal-suffix';
import { pluralize } from '@/entities/fighter/lib/pluralize';

import { safeTrim } from '@/shared/lib/strings/safe-trim';

describe('getOrdinalSuffix', () => {
    it.each([
        [1, 'st'],
        [2, 'nd'],
        [3, 'rd'],
        [4, 'th'],
        [11, 'th'],
        [12, 'th'],
        [13, 'th'],
        [21, 'st'],
        [22, 'nd'],
        [23, 'rd'],
    ])('gives %i the suffix "%s"', (value, suffix) => {
        expect(getOrdinalSuffix(value)).toBe(suffix);
    });
});

describe('pluralize', () => {
    it('keeps the noun singular for one', () => {
        expect(pluralize(1, 'fight')).toBe('1 fight');
    });

    it('adds the default suffix for zero and many', () => {
        expect(pluralize(0, 'fight')).toBe('0 fights');
        expect(pluralize(3, 'fight')).toBe('3 fights');
    });

    it('uses a custom suffix', () => {
        expect(pluralize(2, 'match', 'es')).toBe('2 matches');
    });
});

describe('safeTrim', () => {
    it('trims a string', () => {
        expect(safeTrim('  Greyball  ')).toBe('Greyball');
    });

    it('returns an empty string for null and undefined', () => {
        expect(safeTrim(null)).toBe('');
        expect(safeTrim(undefined)).toBe('');
    });
});

describe('exists', () => {
    it('is false for null and undefined', () => {
        expect(exists(null)).toBe(false);
        expect(exists(undefined)).toBe(false);
    });

    it('is true for falsy values that are not null or undefined', () => {
        expect(exists(0)).toBe(true);
        expect(exists('')).toBe(true);
        expect(exists(false)).toBe(true);
    });

    it('narrows an array to its present items', () => {
        const values: (string | null)[] = ['a', null, 'b'];
        const present: string[] = values.filter(exists);
        expect(present).toEqual(['a', 'b']);
    });
});

describe('includes', () => {
    const SIZES = ['sm', 'md', 'lg'] as const;

    it('is true for a member of a readonly array', () => {
        expect(includes(SIZES, 'md')).toBe(true);
    });

    it('is false for a value that is not a member', () => {
        expect(includes(SIZES, 'xl')).toBe(false);
        expect(includes(SIZES, 1)).toBe(false);
    });
});
