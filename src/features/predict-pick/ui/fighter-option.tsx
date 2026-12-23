import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import type { FightFighterCardResponse } from '@/shared/types/fight/fight-fighter-card-response.type';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { OptionCard } from '@/shared/ui/option-card';
import { Tag } from '@/shared/ui/tag';

import { UNDERDOG_XP } from '../config/pick-rules';

interface FighterOptionProps {
    card: FightFighterCardResponse;
    selected: boolean;
    underdog: boolean;
    onSelect: () => void;
}

export function FighterOption({ card, selected, underdog, onSelect }: FighterOptionProps) {
    return (
        <OptionCard
            layout="stacked"
            title={card.fullName}
            subtitle={card.recordBeforeFight || undefined}
            selected={selected}
            onSelect={onSelect}
            className="min-w-0 flex-1"
            media={
                <Avatar size="option">
                    {card.fightPicURI ? (
                        <AvatarImage src={card.fightPicURI} alt={card.fullName} />
                    ) : null}
                    <AvatarFallback>{initialsFormatter(card.fullName)}</AvatarFallback>
                </Avatar>
            }
        >
            {underdog ? (
                <Tag
                    variant="gold"
                    shape="pill"
                    label={`Underdog · +${UNDERDOG_XP} XP`}
                    className="self-center"
                />
            ) : null}
        </OptionCard>
    );
}
