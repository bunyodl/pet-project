import { formatResultLead } from '@/shared/lib/strings/format-result-lead';

describe('formatResultLead', () => {
    it.each([
        ['Submission', 'Rear Naked Choke', 'Submission, Rear Naked Choke'],
        ['KO/TKO', 'Headkick', 'KO/TKO, Headkick'],
        ['Decision', 'Unanimous', 'Decision, Unanimous'],
        [null, 'Rear Naked Choke', 'Rear Naked Choke'],
        ['Submission', null, 'Submission'],
    ])('formats (%s, %s) as "%s"', (result, lead, expected) => {
        expect(formatResultLead(result, lead)).toBe(expected);
    });

    it('returns the lead as it is when it already starts with the result', () => {
        expect(
            formatResultLead('Submission', 'Submission, Rear Naked Choke'),
        ).toBe('Submission, Rear Naked Choke');
    });
});
