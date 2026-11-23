import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type YourPickRowProps = {
    label: string;
    isRight: boolean;
};

export function YourPickRow({ label, isRight }: YourPickRowProps) {
    return (
        <View
            className={cn(
                'min-h-12 flex-row items-center justify-between gap-3 rounded-lg px-4 py-3',
                isRight ? 'bg-win-bg' : 'bg-loss-bg',
            )}
        >
            <Text className="text-body-sm shrink font-semibold">{label}</Text>
            <Text
                aria-label={isRight ? 'Correct pick' : 'No points'}
                className={cn(
                    'text-body-sm font-bold',
                    isRight ? 'text-win' : 'text-loss',
                )}
            >
                {isRight ? '✓' : '✗ NP'}
            </Text>
        </View>
    );
}
