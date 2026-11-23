import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import type { FightFighterCardResponse } from '@/entities/fighter';

import { cn } from '@/shared/lib/class-names/cn';
import { getValidImageSrc } from '@/shared/lib/images/get-valid-image-src';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';
import { TypographyH4, TypographySmall } from '@/shared/ui/typography';

import type { FightOutcome } from '../../lib/get-event-fight-outcome';

interface EventFighterCardProps {
    fighter: FightFighterCardResponse;
    fighterOutcome: FightOutcome;
    variant?: 'default' | 'featured';
    position?: 'left' | 'right';
}

const OUTCOME_BORDER_MAP = {
    won: 'border-2 border-fighter-won',
    lost: 'border-2 border-fighter-lost',
    draw: 'border-2 border-fighter-draw',
    'no-contest': 'border-2 border-fighter-no-contest',
    pending: '',
} as const satisfies Record<FightOutcome, string>;

export function EventFighterCard({
    fighter,
    fighterOutcome,
    variant = 'default',
    position,
}: EventFighterCardProps) {
    const isRight = position === 'right';

    return (
        <Link href={`/fighters/${fighter.slug}`} asChild>
            <Pressable
                role="link"
                className={cn(
                    'w-2/5 flex-col gap-2',
                    isRight && 'items-end',
                    fighterOutcome === 'lost' && 'opacity-60',
                )}
            >
                <EventFighterCardImage
                    fighter={fighter}
                    fighterOutcome={fighterOutcome}
                    variant={variant}
                />
                <EventFighterCardInfo fighter={fighter} isRight={isRight} />
            </Pressable>
        </Link>
    );
}

interface EventFighterCardImageProps {
    fighter: FightFighterCardResponse;
    fighterOutcome: FightOutcome;
    variant: 'default' | 'featured';
}

function EventFighterCardImage({
    fighter,
    fighterOutcome,
    variant,
}: EventFighterCardImageProps) {
    const isWinner = variant === 'featured' && fighterOutcome === 'won';
    const showBadge = fighterOutcome === 'won' || fighterOutcome === 'draw';
    const imageSrc = getValidImageSrc(fighter.fightPicURI);

    return (
        <View className="relative shrink-0 self-auto">
            <Avatar
                className={cn(
                    'size-15 rounded-full',
                    OUTCOME_BORDER_MAP[fighterOutcome],
                    isWinner && 'bg-fighter-winner-bg',
                )}
            >
                {imageSrc && (
                    <AvatarImage
                        src={imageSrc}
                        alt={fighter.fullName}
                        className="object-cover"
                    />
                )}
                <AvatarFallback
                    className="bg-avatar-fallback-bg rounded-full"
                    textClassName="text-sm font-semibold"
                >
                    {initialsFormatter(fighter.fullName)}
                </AvatarFallback>
            </Avatar>
            {showBadge && <OutcomeBadge outcome={fighterOutcome} />}
        </View>
    );
}

interface EventFighterCardInfoProps {
    fighter: FightFighterCardResponse;
    isRight: boolean;
}

function EventFighterCardInfo({ fighter, isRight }: EventFighterCardInfoProps) {
    const nickname = fighter.nickname?.trim() ?? '';

    return (
        <View className={cn('flex-col', isRight && 'items-end')}>
            {/* Non-breaking space keeps the line, so names stay level. */}
            <TypographySmall
                className={cn(
                    'text-fighter-nickname line-clamp-1 text-xs font-semibold',
                    isRight && 'text-right',
                    !nickname && 'opacity-0',
                )}
            >
                {nickname ? `"${nickname}"` : '\u00A0'}
            </TypographySmall>
            <TypographyH4
                className={cn(
                    'text-secondary line-clamp-1 text-sm font-bold',
                    isRight && 'text-right',
                )}
            >
                {fighter.fullName.trim()}
            </TypographyH4>
        </View>
    );
}

function OutcomeBadge({ outcome }: { outcome: 'won' | 'draw' }) {
    const isWon = outcome === 'won';

    return (
        <View
            role="status"
            aria-label={isWon ? 'Winner' : 'Draw'}
            className={cn(
                'absolute bottom-2 left-1/2 size-5 -translate-x-1/2 translate-y-1/2',
                'items-center justify-center rounded-full',
                isWon ? 'bg-fighter-won' : 'bg-fighter-draw',
            )}
        >
            <Text
                aria-hidden
                className="text-primary-foreground text-[10px] font-bold"
            >
                {isWon ? 'W' : 'D'}
            </Text>
        </View>
    );
}
