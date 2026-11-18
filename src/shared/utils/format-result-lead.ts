/**
 * Combines a fight result type with its method/technique to form the full
 * result label.
 *
 * If the lead already starts with the result type (e.g. the API returns the
 * combined string), the value is returned as-is to avoid duplication.
 *
 * @example
 * formatResultLead('Submission', 'Rear Naked Choke') // 'Submission, Rear Naked Choke'
 * formatResultLead('KO/TKO', 'Headkick')             // 'KO/TKO, Headkick'
 * formatResultLead('Decision', 'Unanimous')          // 'Decision, Unanimous'
 * formatResultLead(null, 'Rear Naked Choke')         // 'Rear Naked Choke'
 * formatResultLead('Submission', null)               // 'Submission'
 */
export function formatResultLead(
    result: string | null | undefined,
    lead: string | null | undefined,
): string | null {
    if (!result) return lead ?? null;
    if (!lead) return result;

    return lead.startsWith(result) ? lead : `${result}, ${lead}`;
}
