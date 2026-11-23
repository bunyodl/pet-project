import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import { WINNER_RING } from '../config/fight-header-style';
import type { FightHeaderFighter } from '../types/fight-header-props.type';

type FightFighterContentProps = {
    fighter: FightHeaderFighter;
};

export function FightFighterContent({ fighter }: FightFighterContentProps) {
    return (
        <>
            <View className="relative">
                <Avatar className="size-19">
                    {fighter.imageUri ? (
                        <AvatarImage
                            src={fighter.imageUri}
                            alt={fighter.name}
                        />
                    ) : null}
                    <AvatarFallback
                        className="bg-on-dark-fill"
                        textClassName="text-number-cell text-on-dark"
                    >
                        {initialsFormatter(fighter.name)}
                    </AvatarFallback>
                </Avatar>
                {fighter.isWinner ? (
                    <View
                        aria-hidden
                        className={cn('absolute rounded-full', WINNER_RING)}
                    />
                ) : null}
            </View>
            <Text className="text-body-lg text-on-dark text-center leading-[1.2] font-semibold">
                {fighter.name}
            </Text>
            {fighter.record ? (
                <Text className="text-caption text-on-dark-muted">
                    {fighter.record}
                </Text>
            ) : null}
        </>
    );
}
