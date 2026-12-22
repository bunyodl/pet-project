import { type Href, Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

type BoutFighter = {
    name: string;
    record: string;
    imageUrl?: string | null;
    href?: Href;
};

type BoutFighterProps = {
    fighter: BoutFighter;
    dark?: boolean;
    main?: boolean;
};

function BoutFighterColumn({ fighter, dark, main }: BoutFighterProps) {
    const content = (
        <>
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
        </>
    );

    if (!fighter.href) {
        return (
            <View className="min-w-0 flex-1 items-center gap-1.5">
                {content}
            </View>
        );
    }

    return (
        <Link href={fighter.href} asChild>
            <Pressable
                role="link"
                aria-label={`${fighter.name}, ${fighter.record}`}
                className="min-h-11 min-w-0 flex-1 items-center gap-1.5 active:opacity-70"
            >
                {content}
            </Pressable>
        </Link>
    );
}

export type { BoutFighter };
export { BoutFighterColumn };
