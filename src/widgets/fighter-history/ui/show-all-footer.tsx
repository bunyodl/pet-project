import { Pressable, View } from 'react-native';

import { Text } from '@/shared/ui/text';

type ShowAllFooterProps = {
    shown: number;
    total: number;
    noun: string;
    onShowAll: () => void;
};

export function ShowAllFooter({
    shown,
    total,
    noun,
    onShowAll,
}: ShowAllFooterProps) {
    return (
        <View className="flex-row flex-wrap items-center pt-3.5">
            <Text className="text-caption text-text-muted">
                {`Showing ${shown} of ${total} ${noun} · `}
            </Text>
            <Pressable role="button" hitSlop={12} onPress={onShowAll}>
                <Text className="text-caption text-primary font-semibold">
                    Show all
                </Text>
            </Pressable>
        </View>
    );
}
