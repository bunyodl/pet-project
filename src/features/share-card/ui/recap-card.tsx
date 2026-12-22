import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import type { RecapShareData } from '../types/share-card.type';
import { NavyStoryFrame } from './navy-story-frame';

export function RecapCard({ data }: { data: RecapShareData }) {
    return (
        <NavyStoryFrame caption="Fight-Night Recap">
            <View className="flex-1 justify-center gap-7">
                <Text className="text-display text-on-dark font-bold">
                    {data.eventName}
                </Text>
                <View className="gap-2">
                    <Text className="font-display text-number-xl text-on-dark">
                        {`${String(data.right)}/${String(data.total)}`}
                    </Text>
                    <Text className="text-body text-on-dark-muted font-medium">
                        {`picks right · ${String(data.percent)}%`}
                    </Text>
                </View>
                <Text className="font-display text-number-lg text-fighter-won">
                    {`+${String(data.xp)} XP`}
                </Text>
                <View className="flex-row gap-1">
                    {data.dots.map(dot => (
                        <View
                            key={dot.id}
                            className={cn(
                                'h-2.5 flex-1 rounded-full',
                                dot.hit ? 'bg-fighter-won' : 'bg-on-dark/25',
                            )}
                        />
                    ))}
                </View>
            </View>
        </NavyStoryFrame>
    );
}
