import { View } from 'react-native';

import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';
import { initialsFormatter } from '@/shared/utils/initials-formatter';

type BoutFighter = {
    name: string;
    record: string;
    imageUrl?: string | null;
};

type BoutFighterProps = {
    fighter: BoutFighter;
    dark?: boolean;
    main?: boolean;
};

function BoutFighterColumn({ fighter, dark, main }: BoutFighterProps) {
    return (
        <View className="min-w-0 flex-1 items-center gap-1.5">
            <Avatar size="lg">
                {fighter.imageUrl ? (
                    <AvatarImage src={fighter.imageUrl} alt={fighter.name} />
                ) : null}
                <AvatarFallback className={cn(main && 'bg-white')}>
                    {initialsFormatter(fighter.name)}
                </AvatarFallback>
            </Avatar>
            <Text
                className={cn(
                    'text-body text-center leading-tight font-semibold',
                    dark ? 'text-on-dark' : 'text-ink',
                )}
            >
                {fighter.name}
            </Text>
            <Text
                className={cn(
                    'text-caption',
                    dark ? 'text-on-dark-muted' : 'text-text-muted',
                )}
            >
                {fighter.record}
            </Text>
        </View>
    );
}

export type { BoutFighter };
export { BoutFighterColumn };
