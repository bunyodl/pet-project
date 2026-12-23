import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';
import { OptionCardGroup } from '@/shared/ui/option-card';

import { FighterOption } from './fighter-option';

interface FighterOptionsProps {
    fight: FightDetailsResponse;
    underdogId: number | null;
    selectedId: number | null;
    onSelect: (fighterId: number) => void;
}

export function FighterOptions({ fight, underdogId, selectedId, onSelect }: FighterOptionsProps) {
    return (
        <OptionCardGroup aria-label="Who you got" className="flex-row gap-2.5">
            {[fight.fighter1Card, fight.fighter2Card].map(card => (
                <FighterOption
                    key={card.id}
                    card={card}
                    selected={card.id === selectedId}
                    underdog={card.id === underdogId}
                    onSelect={() => onSelect(card.id)}
                />
            ))}
        </OptionCardGroup>
    );
}
