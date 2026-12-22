import { Pressable } from 'react-native';

import { Text } from '@/shared/ui/text';

type RowActionProps = {
    label: string;
    accessibilityLabel?: string;
    onPress: () => void;
};

export function RowAction({
    label,
    accessibilityLabel,
    onPress,
}: RowActionProps) {
    return (
        <Pressable
            role="button"
            aria-label={accessibilityLabel ?? label}
            hitSlop={12}
            onPress={onPress}
            className="min-h-11 justify-center active:opacity-70"
        >
            <Text className="text-body-sm text-primary-text">{label}</Text>
        </Pressable>
    );
}
