import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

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
