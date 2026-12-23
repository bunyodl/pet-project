import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import type { FightFighterCardResponse } from '@/shared/types/fight/fight-fighter-card-response.type';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { OptionCard } from '@/shared/ui/option-card';
import { Tag } from '@/shared/ui/tag';

interface FighterOptionProps {
    card: FightFighterCardResponse;
    subtitle: string | undefined;
    tag: string | null;
    selected: boolean;
    onSelect: () => void;
}

export function FighterOption({ card, subtitle, tag, selected, onSelect }: FighterOptionProps) {
    return (
        <OptionCard
            layout="stacked"
            title={card.fullName}
            subtitle={subtitle}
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
            {tag ? <Tag variant="gold" shape="pill" label={tag} className="self-center" /> : null}
        </OptionCard>
    );
}
