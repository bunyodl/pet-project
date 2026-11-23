import { formatRoundsLabel } from '@/entities/event';

import type { FightRecord } from '../types/fight-record.type';

const POSITION_LABELS: Record<string, string> = {
    'Main Event': 'Main Event',
    'Co-Main Event': 'Co-Main',
};

type BuildTagLineParams = {
    fight: FightRecord;
    eventName: string | undefined;
    cardType: string | null | undefined;
};

export function buildTagLine({
    fight,
    eventName,
    cardType,
}: BuildTagLineParams) {
    return [
        POSITION_LABELS[cardType ?? fight.type ?? ''],
        fight.isForTitle ? 'Title Fight' : null,
        fight.weightClass,
        formatRoundsLabel(fight.rounds),
        eventName,
    ]
        .filter(Boolean)
        .join(' · ');
}
