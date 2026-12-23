export const FIGHTER_OF_THE_YEAR_COPY = {
    label: 'Your fighter of the year',
    picked: (picked: number, right: number) => `Picked ${picked} times · right ${right} times`,
    neverAgainst: (object: string) => `You never picked against ${object}.`,
    record: (subject: string, wins: number, losses: number) =>
        `${subject} went ${wins}-${losses} this year.`,
    organization: 'Most-followed organization',
    organizationMeta: (name: string, events: number) => `${name} · ${events} events`,
};

export const FIGHTER_PRONOUNS = {
    female: { object: 'her', subject: 'She' },
    male: { object: 'him', subject: 'He' },
    unknown: { object: 'them', subject: 'They' },
} as const;
