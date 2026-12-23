export function formatResultLead(
    result: string | null | undefined,
    lead: string | null | undefined,
): string | null {
    if (!result) {
        return lead ?? null;
    }
    if (!lead) {
        return result;
    }

    return lead.startsWith(result) ? lead : `${result}, ${lead}`;
}
