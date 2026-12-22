import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { PILL_CLASSES } from '../config/sheet-config';

type RarityPillProps = {
    rarity: keyof typeof PILL_CLASSES;
    label: string;
};

export function RarityPill({ rarity, label }: RarityPillProps) {
    const classes = PILL_CLASSES[rarity];

    return (
        <View
            className={cn(
                'rounded-pill h-6.5 items-center justify-center px-3',
                classes.box,
            )}
        >
            <Text className={cn('text-micro font-bold', classes.text)}>
                {label}
            </Text>
        </View>
    );
}
