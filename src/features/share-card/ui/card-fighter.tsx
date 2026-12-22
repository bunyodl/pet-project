import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import type { ShareFighter } from '../types/share-card.type';

type CardFighterProps = {
    fighter: ShareFighter;
    side: 'left' | 'right';
    layout: 'stack' | 'row';
};

export function CardFighter({ fighter, side, layout }: CardFighterProps) {
    const stacked = layout === 'stack';

    return (
        <View
            className={cn(
                'flex-1 items-center',
                stacked ? 'gap-1.5' : 'gap-2.5',
                !stacked && (side === 'left' ? 'flex-row' : 'flex-row-reverse'),
            )}
        >
            <Avatar
                size={stacked ? 'lg' : 'md'}
                className={cn(
                    'border-[3px]',
                    !stacked && 'size-11',
                    side === 'left' ? 'border-primary' : 'border-on-dark/55',
                )}
            >
                <AvatarFallback
                    className="bg-on-dark-fill"
                    textClassName={cn(
                        'text-on-dark',
                        !stacked && 'text-[15px]',
                    )}
                >
                    {fighter.initials}
                </AvatarFallback>
            </Avatar>
            <Text
                numberOfLines={1}
                className={cn(
                    'text-on-dark font-bold',
                    stacked ? 'text-body-sm' : 'text-body',
                )}
            >
                {fighter.name}
            </Text>
        </View>
    );
}
