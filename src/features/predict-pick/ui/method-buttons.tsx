import { View } from 'react-native';

import type { PredictedMethod } from '@/entities/prediction';

import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

import { PICK_METHODS } from '../config/predict-pick.config';

type MethodButtonsProps = {
    selected: PredictedMethod | null;
    onSelect: (method: PredictedMethod) => void;
};

export function MethodButtons({ selected, onSelect }: MethodButtonsProps) {
    return (
        <View className="gap-2">
            <Text role="heading" className="text-body font-semibold">
                How does it end?
            </Text>
            <View role="radiogroup" className="flex-row gap-2">
                {PICK_METHODS.map(method => (
                    <Button
                        key={method}
                        role="radio"
                        aria-checked={method === selected}
                        variant={method === selected ? 'ink' : 'outline'}
                        shape="default"
                        className="h-11 flex-1 px-2"
                        textClassName="text-body font-semibold"
                        onPress={() => onSelect(method)}
                    >
                        {method}
                    </Button>
                ))}
            </View>
        </View>
    );
}
