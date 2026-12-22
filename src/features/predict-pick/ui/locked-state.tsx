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
            <View className="bg-win-soft flex-row items-center gap-2.5 rounded-lg px-3.5 py-3">
                <Animated.View
                    entering={lockCheckPop}
                    className="bg-win size-6 items-center justify-center rounded-full"
                >
                    <Icon as={Check} className="text-on-dark size-4" />
                </Animated.View>
                <Text className="text-body text-win flex-1 font-semibold">
                    {`Locked In: ${pickLine}`}
                </Text>
            </View>
            {agreement === null ? null : (
                <Text className="text-body-sm text-text-secondary">
                    {agreement}
                </Text>
            )}
            <View className="flex-row gap-2.5">
                <Button
                    variant="outline"
                    shape="default"
                    className="flex-1"
                    onPress={onEdit}
                >
                    Edit Pick
                </Button>
                <Button
                    shape="default"
                    className="flex-1"
                    onPress={nextLabel === null ? onDone : onNext}
                >
                    {nextLabel ?? 'Done'}
                </Button>
            </View>
        </>
    );
}
