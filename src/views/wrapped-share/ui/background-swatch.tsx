import { Pressable } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type BackgroundSwatchProps = {
    name: string;
    className: string;
    selected: boolean;
    onPress: () => void;
};

export function BackgroundSwatch({
    name,
    className,
    selected,
    onPress,
}: BackgroundSwatchProps) {
    return (
        <Pressable
            role="radio"
            aria-checked={selected}
            aria-label={name}
            onPress={onPress}
            className={cn(
                'h-14 flex-1 justify-end rounded-lg px-2.5 py-2 active:opacity-80',
                className,
                selected && 'shadow-selected',
            )}
        >
            <Text className="text-micro text-on-dark font-semibold">
                {name}
            </Text>
        </Pressable>
    );
}
