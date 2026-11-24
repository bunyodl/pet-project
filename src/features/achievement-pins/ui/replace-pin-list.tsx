import { View } from 'react-native';

import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

type PinOption = { id: string; label: string };

type ReplacePinListProps = {
    options: PinOption[];
    onPick: (id: string) => void;
    onCancel: () => void;
};

export function ReplacePinList({
    options,
    onPick,
    onCancel,
}: ReplacePinListProps) {
    return (
        <View className="w-full gap-2">
            <Text
                role="heading"
                className="text-body text-center font-semibold"
            >
                Your trophy case is full
            </Text>
            <Text className="text-body-sm text-text-muted mb-1 text-center">
                Choose one to replace.
            </Text>
            {options.map(option => (
                <Button
                    key={option.id}
                    variant="outline"
                    shape="default"
                    className="rounded-lg"
                    onPress={() => onPick(option.id)}
                >
                    {option.label}
                </Button>
            ))}
            <Button variant="ghost" onPress={onCancel}>
                Cancel
            </Button>
        </View>
    );
}
