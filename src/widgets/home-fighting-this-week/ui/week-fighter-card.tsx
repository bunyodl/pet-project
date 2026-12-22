import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import type { WeekFighter } from '../types/week-fighter.type';

type WeekFighterCardProps = {
    fighter: WeekFighter;
};

const NAME_LEADING = 'leading-[1.25]';
const VERSUS_LEADING = 'leading-[1.4]';

export function WeekFighterCard({ fighter }: WeekFighterCardProps) {
    return (
        <Link href={routes.fighter(fighter.slug)} asChild>
            <Pressable
                role="link"
                className="border-border w-37.5 items-center gap-1.5 rounded-xl border px-3 py-3.5 active:opacity-70"
            >
                <Avatar size="lg">
                    {fighter.imageUri ? (
                        <AvatarImage src={fighter.imageUri} alt="" />
                    ) : null}
                    <AvatarFallback>
                        {initialsFormatter(fighter.name)}
                    </AvatarFallback>
                </Avatar>
                <Text
                    numberOfLines={2}
                    className={`text-body text-ink text-center font-semibold ${NAME_LEADING}`}
                >
                    {fighter.name}
                </Text>
                {fighter.record ? (
                    <Text className="text-micro text-text-muted">
                        {fighter.record}
                    </Text>
                ) : null}
                <View className="border-border mt-0.5 self-stretch border-t pt-2">
                    <Text
                        className={`text-micro text-text-secondary ${VERSUS_LEADING}`}
                    >
                        {`vs. ${fighter.opponent}\n`}
                        <Text className="text-ink font-bold">
                            {fighter.when}
                        </Text>
                    </Text>
                </View>
            </Pressable>
        </Link>
    );
}
