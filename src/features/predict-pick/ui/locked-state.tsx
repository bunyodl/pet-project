import { Check } from 'lucide-react-native';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { lockCheckPop } from '../config/lock-check-pop';

type LockedStateProps = {
    pickLine: string;
    agreement: string | null;
    nextLabel: string | null;
    onEdit: () => void;
    onNext: () => void;
    onDone: () => void;
};

export function LockedState({
    pickLine,
    agreement,
    nextLabel,
    onEdit,
    onNext,
    onDone,
}: LockedStateProps) {
    return (
        <>
            <View
                role="status"
                className="bg-primary-tint greyball-border flex-row items-center gap-3.5 rounded-none p-4"
            >
                <View className="size-11 shrink-0">
                    <Animated.View
                        entering={lockCheckPop}
                        className="bg-primary size-11 items-center justify-center rounded-full"
                    >
                        <Icon as={Check} className="text-on-dark size-5.5" />
                    </Animated.View>
                </View>
                <View className="flex-1 gap-0.5">
                    <Text className="text-body-lg font-semibold">
                        {`Locked In: ${pickLine}`}
                    </Text>
                    {agreement === null ? null : (
                        <Text className="text-body-sm text-text-secondary">
                            {agreement}
                        </Text>
                    )}
                </View>
            </View>
            <View className="flex-row gap-2.5">
                <Button
                    variant="outline"
                    shape="default"
                    className="h-13 flex-none rounded-lg px-5"
                    onPress={onEdit}
                >
                    Edit Pick
                </Button>
                <Button
                    variant="ink"
                    size="cta"
                    className="h-13 flex-1"
                    onPress={nextLabel === null ? onDone : onNext}
                >
                    {nextLabel ?? 'Done'}
                </Button>
            </View>
        </>
    );
}
