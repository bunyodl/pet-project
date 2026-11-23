import { Pressable, View } from 'react-native';

import { Card } from '@/shared/ui/card';
import { Text } from '@/shared/ui/text';

type ResultDrawRowProps = {
    label: string;
    nameA: string;
    nameB: string;
    method: string;
    onPress?: () => void;
};

export function ResultDrawRow({
    label,
    nameA,
    nameB,
    method,
    onPress,
}: ResultDrawRowProps) {
    return (
        <Pressable
            role="link"
            aria-label={`${label}: ${nameA} versus ${nameB}, ${method}`}
            disabled={!onPress}
            onPress={onPress}
            className="active:opacity-70"
        >
            <Card className="gap-2">
                <Text className="text-micro text-text-muted text-center font-semibold">
                    {label}
                </Text>
                <View className="flex-row items-center justify-between gap-2">
                    <Text
                        numberOfLines={1}
                        className="text-body-lg text-ink flex-1 font-medium"
                    >
                        {nameA}
                    </Text>
                    <Text className="text-caption text-text-muted font-semibold">
                        VS
                    </Text>
                    <Text
                        numberOfLines={1}
                        className="text-body-lg text-ink flex-1 text-right font-medium"
                    >
                        {nameB}
                    </Text>
                </View>
                <Text className="text-caption text-text-secondary">
                    {method}
                </Text>
            </Card>
        </Pressable>
    );
}
