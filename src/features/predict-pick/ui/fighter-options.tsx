import { use } from 'react';

import type { FightPredictionStats } from '@/entities/prediction';

import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';
import { OptionCardGroup } from '@/shared/ui/option-card';

import { UNDERDOG_XP } from '../config/pick-rules';
import { buildFighterSubtitle } from '../lib/build-fighter-subtitle';
import { getFighterShare } from '../lib/get-fighter-share';
import { FighterCardCopyContext } from '../model/fighter-card-copy-context';
import { FighterOption } from './fighter-option';

interface FighterOptionsProps {
    fight: FightDetailsResponse;
    stats: FightPredictionStats | undefined;
    blind: boolean;
    selectedId: number | null;
    onSelect: (fighterId: number) => void;
}

export function FighterOptions({ fight, stats, blind, selectedId, onSelect }: FighterOptionsProps) {
    const penalty = use(FighterCardCopyContext) === 'penalty';
    const underdogTag = penalty ? 'Underdog' : `Underdog · +${UNDERDOG_XP} XP`;
    const shareOf = (fighterId: number) =>
        penalty && !blind ? getFighterShare(stats, fighterId) : null;

    return (
        <OptionCardGroup aria-label="Who you got" className="flex-row gap-2.5">
            {[fight.fighter1Card, fight.fighter2Card].map(card => (
                <FighterOption
                    key={card.id}
                    card={card}
                    subtitle={buildFighterSubtitle(card.recordBeforeFight, shareOf(card.id))}
                    tag={card.id === stats?.underdogFighterId ? underdogTag : null}
                    selected={card.id === selectedId}
                    onSelect={() => onSelect(card.id)}
                />
            ))}
        </OptionCardGroup>
    );
}
