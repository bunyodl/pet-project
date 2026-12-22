import { View } from 'react-native';

import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import type { MeBarContent } from '../types/me-bar-content.type';

export function BarContent({ content }: { content: MeBarContent }) {
    return (
        <>
            {content.rank ? (
                <Text className="font-display text-body-lg text-on-dark">
                    {content.rank}
                </Text>
            ) : null}
            {content.initials ? (
                <Avatar className="size-9" aria-hidden>
                    <AvatarFallback
                        className="bg-primary"
                        textClassName="text-caption text-on-dark"
                    >
                        {content.initials}
                    </AvatarFallback>
                </Avatar>
            ) : null}
            <View className="min-w-0 flex-1 gap-px">
                <Text
                    numberOfLines={1}
                    className="text-body-sm text-on-dark font-semibold"
                >
                    {content.title}
                </Text>
                {content.detail ? (
                    <Text className="text-micro text-on-dark-muted">
                        {content.detail}
                    </Text>
                ) : null}
            </View>
            {content.value ? (
                <Text className="text-body-sm text-on-dark font-bold">
                    {content.value}
                </Text>
            ) : null}
        </>
    );
}
