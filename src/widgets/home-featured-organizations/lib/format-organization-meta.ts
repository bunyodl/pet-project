const JOINER = ' · ';

export function formatOrganizationMeta(
    eventsCount: number | undefined,
    headquarters: string | null,
): string {
    const events =
        eventsCount === undefined
            ? null
            : `${eventsCount} ${eventsCount === 1 ? 'event' : 'events'}`;

    return [events, headquarters].filter(Boolean).join(JOINER);
}
