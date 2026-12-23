import { Pressable } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import type { FightFighterCardResponse } from '@/shared/types/fight/fight-fighter-card-response.type';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Tag } from '@/shared/ui/tag';
import { Text } from '@/shared/ui/text';

import { UNDERDOG_XP } from '../config/pick-rules';

interface FighterOptionProps {
    card: FightFighterCardResponse;
    selected: boolean;
    underdog: boolean;
    onSelect: () => void;
}

export function FighterOption({ card, selected, underdog, onSelect }: FighterOptionProps) {
    return (
        <Pressable
            role="radio"
            aria-checked={selected}
            onPress={onSelect}
            className={cn(
                'bg-background border-border min-w-0 flex-1 items-center gap-1.5 rounded-xl border px-2 py-3.5 active:opacity-70',
                selected && 'border-primary bg-primary-wash border-2 px-[7px] py-[13px]',
            )}
        >
            <Avatar size="lg" className="size-15">
                {card.fightPicURI ? (
                    <AvatarImage src={card.fightPicURI} alt={card.fullName} />
                ) : null}
                <AvatarFallback>{initialsFormatter(card.fullName)}</AvatarFallback>
            </Avatar>
            <Text numberOfLines={2} className="text-body text-foreground text-center font-semibold">
                {card.fullName}
            </Text>
            {card.recordBeforeFight ? (
                <Text className="text-caption text-text-muted">{card.recordBeforeFight}</Text>
            ) : null}
            {underdog ? (
                <Tag
                    variant="gold"
                    label={`Underdog · +${UNDERDOG_XP} XP`}
                    className="self-center"
                />
            ) : null}
        </Pressable>
    );
}
