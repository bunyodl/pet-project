import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import { WRAPPED_COPY } from '../config/wrapped-copy';
import {
    WRAPPED_SHARE_BACKGROUNDS,
    WRAPPED_SHARE_CARD_SIZE,
} from '../config/wrapped-share';
import { shareCardContent } from '../lib/share-card-content';
import type { WrappedShareOptions } from '../types/wrapped-share.type';
import type { WrappedStory } from '../types/wrapped-story.type';

const TITLE_LINES = 3;
const TITLE_MIN_SCALE = 0.6;

type WrappedShareCardProps = {
    story: WrappedStory;
    options: WrappedShareOptions;
};

export function WrappedShareCard({ story, options }: WrappedShareCardProps) {
    const { title, name, user, stats } = shareCardContent(story, options);
    const background = WRAPPED_SHARE_BACKGROUNDS.find(
        entry => entry.id === options.background,
    );

    return (
        <View
            className={cn(
                'gap-4 overflow-hidden px-6 py-10',
                background?.className,
            )}
            style={WRAPPED_SHARE_CARD_SIZE}
        >
            <Text className="text-title font-display text-on-dark-muted tracking-[3px]">
                {WRAPPED_COPY.label}
            </Text>
            <Text
                numberOfLines={TITLE_LINES}
                adjustsFontSizeToFit
                minimumFontScale={TITLE_MIN_SCALE}
                className="font-display text-number-xl text-on-dark leading-[1.05]"
            >
                {title}
            </Text>
            <View className="mt-4 gap-3">
                {stats.map(stat => (
                    <View
                        key={stat.id}
                        className="flex-row items-baseline gap-3"
                    >
                        <Text className="font-display text-number-lg text-on-dark">
                            {stat.value}
                        </Text>
                        <Text className="text-body-lg text-on-dark-muted">
                            {stat.label}
                        </Text>
                    </View>
                ))}
            </View>
            <View className="mt-auto flex-row items-center gap-4">
                {user ? (
                    <Avatar className="size-14">
                        {user.image ? (
                            <AvatarImage src={user.image} alt={user.name} />
                        ) : null}
                        <AvatarFallback textClassName="text-card-title font-bold">
                            {user.initials}
                        </AvatarFallback>
                    </Avatar>
                ) : null}
                <Text
                    numberOfLines={1}
                    className="text-title text-on-dark min-w-0 flex-1 font-semibold"
                >
                    {name}
                </Text>
            </View>
        </View>
    );
}
