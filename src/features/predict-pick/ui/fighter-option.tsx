import { View } from 'react-native';

import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import type { FightFighterCardResponse } from '@/shared/types/fight/fight-fighter-card-response.type';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { OptionCard } from '@/shared/ui/option-card';
import { Tag } from '@/shared/ui/tag';

import { UNDERDOG_XP } from '../config/pick-rules';

type FighterOptionProps = {
    card: FightFighterCardResponse;
    selected: boolean;
    underdog: boolean;
    onSelect: () => void;
};

export function FighterOption({
    card,
    selected,
    underdog,
    onSelect,
}: FighterOptionProps) {
    return (
        <View className="flex-row items-center gap-3">
            <Avatar size="lg">
                {card.fightPicURI ? (
                    <AvatarImage src={card.fightPicURI} alt={card.fullName} />
                ) : null}
                <AvatarFallback>
                    {initialsFormatter(card.fullName)}
                </AvatarFallback>
            </Avatar>
            <View className="min-w-0 flex-1 gap-1.5">
                <OptionCard
                    title={card.fullName}
                    subtitle={card.recordBeforeFight ?? undefined}
                    selected={selected}
                    onSelect={onSelect}
                />
                {underdog ? (
                    <Tag
                        variant="gold"
                        label={`Underdog · +${UNDERDOG_XP} XP`}
                    />
                ) : null}
            </View>
        </View>
    );
}
