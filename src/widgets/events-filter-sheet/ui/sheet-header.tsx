import { View } from 'react-native';

import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

type SheetHeaderProps = {
    title: string;
    actionLabel: string;
    onAction: () => void;
};

export function SheetHeader({
    title,
    actionLabel,
    onAction,
}: SheetHeaderProps) {
    return (
        <View className="flex-row items-center justify-between">
            <Text role="heading" className="text-card-title font-semibold">
                {title}
            </Text>
            <Button variant="ghost" size="sm" shape="pill" onPress={onAction}>
                {actionLabel}
            </Button>
        </View>
    );
}
