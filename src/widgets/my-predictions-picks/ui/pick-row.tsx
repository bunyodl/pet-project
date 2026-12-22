import { Pressable, View } from 'react-native';

import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import type { PickRowData } from '../types/pick-row.type';
import { PickBanner } from './pick-banner';

type PickRowProps = {
    row: PickRowData;
    onPress: () => void;
};

export function PickRow({ row, onPress }: PickRowProps) {
    return (
        <Pressable
            role="button"
            aria-label={`${row.title}, ${row.banner.message}`}
            onPress={onPress}
            className="border-divider gap-2.5 border-b py-3.5 active:opacity-70"
        >
            <View className="flex-row items-center gap-3">
                <Avatar size="sm" className="size-10">
                    {row.imageUri ? (
                        <AvatarImage src={row.imageUri} alt="" />
                    ) : null}
                    <AvatarFallback>{row.initials}</AvatarFallback>
                </Avatar>
                <View className="flex-1 gap-0.5">
                    <Text
                        numberOfLines={1}
                        className="text-body text-ink font-semibold"
                    >
                        {row.title}
                    </Text>
                    <Text
                        numberOfLines={1}
                        className="text-caption text-text-muted"
                    >
                        {row.meta}
                    </Text>
                </View>
            </View>
            <PickBanner banner={row.banner} />
        </Pressable>
    );
}
