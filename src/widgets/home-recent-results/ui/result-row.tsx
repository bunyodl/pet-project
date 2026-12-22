import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Tag } from '@/shared/ui/tag';
import { Text } from '@/shared/ui/text';

import type { ResultRowData } from '../types/result-row-data.type';

type ResultRowProps = {
    row: ResultRowData;
};

export function ResultRow({ row }: ResultRowProps) {
    const { winner, loser, method } = row;

    return (
        <Link href={routes.fighter(winner.slug)} asChild>
            <Pressable
                role="link"
                aria-label={`${winner.name} defeated ${loser.name}, ${method}`}
                className="border-divider flex-row items-center gap-3.5 border-b py-3.5 active:opacity-70"
            >
                <Avatar className="size-11">
                    {winner.imageUri ? (
                        <AvatarImage src={winner.imageUri} alt="" />
                    ) : null}
                    <AvatarFallback textClassName="text-body font-semibold">
                        {initialsFormatter(winner.name)}
                    </AvatarFallback>
                </Avatar>
                <View className="flex-1 gap-0.75">
                    <Text className="text-body text-ink font-semibold">
                        {winner.name}{' '}
                        <Text className="text-text-muted font-normal">
                            def.
                        </Text>{' '}
                        {loser.name}
                    </Text>
                    <Text className="text-caption text-text-muted">
                        {method}
                    </Text>
                </View>
                <Tag
                    variant="win"
                    label="W"
                    className="h-6 min-w-7 justify-center rounded-full"
                />
            </Pressable>
        </Link>
    );
}
