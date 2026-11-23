import type { Href } from 'expo-router';
import { View } from 'react-native';

import { METHODS } from '@/views/two-factor/start/config/methods';
import { MethodCard } from '@/views/two-factor/start/ui/method-card';

import { Text } from '@/shared/ui/text';

type MethodListProps = {
    onPick: (href: Href) => void;
};

export function MethodList({ onPick }: MethodListProps) {
    return (
        <View className="gap-2.5">
            <Text className="text-body-sm font-semibold">
                Add Greyball to your authenticator
            </Text>
            {METHODS.map(method => (
                <MethodCard
                    key={method.id}
                    method={method}
                    onPress={() => onPick(method.href)}
                />
            ))}
        </View>
    );
}
