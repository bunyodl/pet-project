import { Pause, Play, X } from 'lucide-react-native';
import { View } from 'react-native';

import { WRAPPED_COPY, type WrappedStory } from '@/features/wrapped';

import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { IconButton } from '@/shared/ui/icon-button';
import { Text } from '@/shared/ui/text';

import { CONTROL_HIT_SLOP } from '../config/wrapped-scene';

type WrappedHeaderProps = {
    story: WrappedStory;
    paused: boolean;
    onTogglePause: () => void;
    onClose: () => void;
};

export function WrappedHeader({
    story: { user, year },
    paused,
    onTogglePause,
    onClose,
}: WrappedHeaderProps) {
    return (
        <View className="flex-row items-center gap-2.5 px-1">
            <View className="bg-on-dark rounded-full p-0.5">
                <Avatar size="sm">
                    {user.image ? (
                        <AvatarImage src={user.image} alt={user.name} />
                    ) : null}
                    <AvatarFallback textClassName="font-bold">
                        {user.initials}
                    </AvatarFallback>
                </Avatar>
            </View>
            <View className="min-w-0 flex-1">
                <Text
                    numberOfLines={1}
                    className="text-body-sm text-on-dark font-bold"
                >
                    {user.name}
                </Text>
                <Text className="text-micro text-on-dark-muted">
                    {WRAPPED_COPY.brand(year.year)}
                </Text>
            </View>
            <IconButton
                icon={paused ? Play : Pause}
                label={paused ? WRAPPED_COPY.play : WRAPPED_COPY.pause}
                variant="dark"
                className="size-10 bg-transparent"
                hitSlop={CONTROL_HIT_SLOP}
                onPress={onTogglePause}
            />
            <IconButton
                icon={X}
                label={WRAPPED_COPY.close}
                variant="dark"
                className="size-10 bg-transparent"
                hitSlop={CONTROL_HIT_SLOP}
                onPress={onClose}
            />
        </View>
    );
}
