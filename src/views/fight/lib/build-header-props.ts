import type {
    FightHeaderFighter,
    FightHeaderProps,
} from '@/widgets/fight-header';

import type { EventDetailsResponse } from '@/entities/event';

import { routes } from '@/shared/config/routes';

import type { FightPhase } from '../types/fight-phase.type';
import type {
    FightRecord,
    FightRecordFighter,
} from '../types/fight-record.type';
import { buildHeaderStatus } from './build-header-status';
import { buildTagLine } from './build-tag-line';
import { findEventFight } from './find-event-fight';
import { formatFighterRecord } from './format-fighter-record';

type BuildHeaderPropsParams = {
    fight: FightRecord;
    event: EventDetailsResponse | undefined;
    phase: FightPhase;
};

function toHeaderFighter(
    fighter: FightRecordFighter,
    winnerId: number | null,
    phase: FightPhase,
): FightHeaderFighter {
    return {
        name: fighter.fullName ?? 'TBA',
        record: formatFighterRecord(fighter),
        imageUri: fighter.profilePicURI,
        href: fighter.slug ? routes.fighter(fighter.slug) : null,
        isWinner: phase === 'after' && winnerId === fighter.id,
    };
}

export function buildHeaderProps({
    fight,
    event,
    phase,
}: BuildHeaderPropsParams): Omit<FightHeaderProps, 'onBack' | 'onShare'> {
    const fighters = [
        toHeaderFighter(fight.fighter1, fight.winnerId, phase),
        toHeaderFighter(fight.fighter2, fight.winnerId, phase),
    ] as const;

    return {
        tagLine: buildTagLine({
            fight,
            eventName: event?.name,
            cardType: findEventFight(event, fight.id)?.cardType,
        }),
        fighters,
        hasWinner: fighters.some(({ isWinner }) => isWinner),
        status: buildHeaderStatus({ fight, event, phase }),
        backLabel: event ? `Back to ${event.name}` : 'Back',
    };
}
