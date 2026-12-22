import type { UserPicksEvent, UserPicksStatus } from '@/entities/prediction';

import type { PicksListItem } from '../types/pick-row.type';
import { activeBanner } from './active-banner';
import { formatPickDate } from './format-pick-date';
import { pastBanner } from './past-banner';
import { boutTitle, initialsOf, pickedFighter } from './pick-names';

export function toPickItems(
    events: readonly UserPicksEvent[],
    status: UserPicksStatus,
    now: number,
): PicksListItem[] {
    return events.flatMap(event => {
        const date = formatPickDate(event.date);
        const meta =
            status === 'active' && date
                ? `${event.name} · ${date}`
                : event.name;

        return event.fights.map((fight): PicksListItem => {
            const face = pickedFighter(fight);
            return {
                kind: 'pick',
                key: `${status}-${String(fight.id)}`,
                row: {
                    key: String(fight.id),
                    fightId: fight.id,
                    initials: initialsOf(face.fullName),
                    imageUri: face.fightPicURI,
                    title: boutTitle(
                        fight.fighter1Card.fullName,
                        fight.fighter2Card.fullName,
                    ),
                    meta,
                    banner:
                        status === 'active'
                            ? activeBanner(event, fight, now)
                            : pastBanner(fight),
                },
            };
        });
    });
}

export function countLabel(
    label: string,
    events: readonly UserPicksEvent[] | undefined,
    hasMore: boolean,
): string {
    if (events === undefined) return label;
    const count = events.reduce((sum, event) => sum + event.fights.length, 0);
    return `${label} · ${String(count)}${hasMore ? '+' : ''}`;
}

export function eventNamesByFight(
    events: readonly UserPicksEvent[],
): Map<number, string> {
    return new Map(
        events.flatMap(event =>
            event.fights.map(fight => [fight.id, event.name] as const),
        ),
    );
}
