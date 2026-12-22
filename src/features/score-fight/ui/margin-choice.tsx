import { View } from 'react-native';

import type { Margin } from '@/shared/api/mock/round-scoring/round-scoring';
import { cn } from '@/shared/lib/class-names/cn';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

import { MARGINS } from '../config/score-fight';

type MarginChoiceProps = {
    margin: Margin | undefined;
    onChange: (margin: Margin) => void;
};

export function MarginChoice({ margin, onChange }: MarginChoiceProps) {
    return (
        <View className="gap-2">
            <Text className="text-body-sm text-ink font-semibold">
                By how much?
            </Text>
            <View
                role="radiogroup"
                aria-label="By how much?"
                className="flex-row gap-2"
            >
                {MARGINS.map(option => {
                    const selected = margin === option.margin;
                    return (
                        <Button
                            key={option.margin}
                            variant={selected ? 'ink' : 'outline'}
                            shape="default"
                            role="radio"
                            aria-checked={selected}
                            aria-label={`${option.score} ${option.caption}`}
                            className="h-16 flex-1 flex-col gap-0.5 rounded-lg px-2"
                            onPress={() => onChange(option.margin)}
                        >
                            <Text
                                className={cn(
                                    'font-display text-number-sm',
                                    selected ? 'text-on-dark' : 'text-ink',
                                )}
                            >
                                {option.score}
                            </Text>
                            <Text
                                className={cn(
                                    'text-micro font-medium',
                                    selected
                                        ? 'text-on-dark'
                                        : 'text-text-muted',
                                )}
                            >
                                {option.caption}
                            </Text>
                        </Button>
                    );
                })}
            </View>
        </View>
    );
}
