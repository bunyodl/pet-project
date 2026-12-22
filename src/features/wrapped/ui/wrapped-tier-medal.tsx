import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';
import { TierMedal, type TierName } from '@/shared/ui/tier-medal';

type WrappedTierMedalProps = {
    tier: TierName;
    size: number;
    className?: string;
    labelClassName?: string;
};

export function WrappedTierMedal({
    tier,
    size,
    className,
    labelClassName,
}: WrappedTierMedalProps) {
    return (
        <View className={cn('items-center gap-2', className)}>
            <View
                aria-hidden
                className="overflow-hidden"
                style={{ height: size }}
            >
                <TierMedal tier={tier} size={size} />
            </View>
            <Text
                className={cn(
                    'text-body text-on-dark font-bold',
                    labelClassName,
                )}
            >
                {tier}
            </Text>
        </View>
    );
}
