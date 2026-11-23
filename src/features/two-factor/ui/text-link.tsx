import { Pressable } from 'react-native';

import { Text } from '@/shared/ui/text';

type TextLinkProps = {
    label: string;
    onPress: () => void;
};

export function TextLink({ label, onPress }: TextLinkProps) {
    return (
        <Pressable
            role="link"
            onPress={onPress}
            className="min-h-11 items-center justify-center active:opacity-70"
        >
            <Text className="text-body text-primary font-semibold">
                {label}
            </Text>
        </Pressable>
    );
}
