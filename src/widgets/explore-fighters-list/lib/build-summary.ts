interface SummaryInput {
    weightClass: string | null;
    shown: number;
    total: number;
}

export function buildSummary({ weightClass, shown, total }: SummaryInput) {
    const noun = total === 1 ? 'fighter' : 'fighters';
    if (weightClass) {
        return `${weightClass} · Showing ${shown} of ${total.toLocaleString('en-US')}`;
    }
    return `All weight classes · ${total.toLocaleString('en-US')} ${noun}`;
}
