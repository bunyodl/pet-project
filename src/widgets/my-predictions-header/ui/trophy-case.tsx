import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

import { useTrophyCase } from '../model/hooks/use-trophy-case';
import { TrophyCard } from './trophy-card';

export function TrophyCase() {
    const trophyCase = useTrophyCase();

    if (!trophyCase) return null;

    return (
        <View className="mx-4 mt-6.5 gap-3.5">
            <View className="flex-row items-center justify-between">
                <Text
                    role="heading"
                    className="text-card-title text-ink font-semibold"
                >
                    Trophy Case
                </Text>
                <Link href={routes.achievements} asChild>
                    <Pressable
                        role="link"
                        className="min-h-11 justify-center active:opacity-70"
                    >
                        <Text className="text-body-sm text-primary font-medium">
                            {`All · ${String(trophyCase.earned)} of ${String(trophyCase.total)}`}
                        </Text>
                    </Pressable>
                </Link>
            </View>
            {trophyCase.trophies.length > 0 ? (
                <View className="flex-row gap-2.5">
                    {trophyCase.trophies.map(entry => (
                        <TrophyCard key={entry.id} entry={entry} />
                    ))}
                </View>
            ) : null}
        </View>
    );
}
