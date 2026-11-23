import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type BonusChipsProps = {
    winnerXp: number;
    methodXp: number;
    underdogXp?: number;
    className?: string;
};

function BonusChips({
    winnerXp,
    methodXp,
    underdogXp,
    className,
}: BonusChipsProps) {
    const chips = [
        { label: `Winner +${winnerXp}`, color: 'text-win' },
        { label: `Method +${methodXp}`, color: 'text-win' },
        ...(underdogXp === undefined
            ? []
            : [{ label: `Underdog +${underdogXp}`, color: 'text-gold-text' }]),
    ];

    return (
        <View
            className={cn(
                'bg-win-soft gap-2.5 rounded-lg px-3.5 py-3',
                className,
            )}
        >
            <Text className="text-body-sm text-text-secondary">
                Up for grabs
            </Text>
            <View className="flex-row gap-1.5">
                {chips.map(chip => (
                    <View
                        key={chip.label}
                        className="bg-background rounded-pill flex-1 items-center px-1.5 py-2"
                    >
                        <Text
                            numberOfLines={1}
                            className={cn('text-caption font-bold', chip.color)}
                        >
                            {chip.label}
                        </Text>
                    </View>
                ))}
            </View>
        </View>
    );
}

export type { BonusChipsProps };
export { BonusChips };
