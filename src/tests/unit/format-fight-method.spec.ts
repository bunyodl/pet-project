import { formatFightMethod } from '@/shared/lib/fight/format-fight-method';

describe('formatFightMethod', () => {
    it.each([
        ['Decision', 'Decision,    Unanimous Decision', 'Decision (Unanimous)'],
        ['Decision', 'Unanimous Decision', 'Decision (Unanimous)'],
        ['Decision', 'Split Decision', 'Decision (Split)'],
        ['Decision', 'Decision, Decision, Majority Decision', 'Decision (Majority)'],
        ['Decision', 'Decision, Points', 'Decision (Points)'],
        ['KO/TKO', 'KO/TKO, Punches', 'KO/TKO (Punches)'],
        ['KO/TKO', 'KO/TKO', 'KO/TKO'],
        ['Submission', 'Submission, Rear Naked Choke', 'Submission (Rear Naked Choke)'],
        ['Submission', 'Rare Naked Choke', 'Submission (Rare Naked Choke)'],
        ['Decision', null, 'Decision'],
        [null, 'Unanimous Decision', 'Unanimous Decision'],
    ])('reads %s with lead %p as %p', (result, lead, expected) => {
        expect(formatFightMethod({ result, lead })).toBe(expected);
    });

    it('adds the finish round and time without a leading zero', () => {
        expect(
            formatFightMethod({
                result: 'KO/TKO',
                lead: 'KO/TKO, Punches',
                finishedAtRound: 2,
                finishedAtTime: '03:14',
            }),
        ).toBe('KO/TKO (Punches) · R2 3:14');
    });

    it('shows no result for "Result Unspecified"', () => {
        expect(formatFightMethod({ result: 'Result Unspecified' })).toBeNull();
        expect(
            formatFightMethod({
                result: 'Result Unspecified',
                finishedAtRound: 3,
                finishedAtTime: '5:00',
            }),
        ).toBe('R3 5:00');
    });
});
