import { View } from 'react-native';

import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

import { WRAPPED_COPY } from '../config/wrapped-copy';

type WrappedInviteBodyProps = {
    year: number;
    onOpen: () => void;
    onNotNow: () => void;
};

export function WrappedInviteBody({
    year,
    onOpen,
    onNotNow,
}: WrappedInviteBodyProps) {
    return (
        <>
            <Text
                role="heading"
                className="font-display text-display text-on-dark leading-[1.05]"
            >
                {WRAPPED_COPY.inviteTitle(year)}
            </Text>
            <Text className="text-body-sm text-on-dark/80">
                {WRAPPED_COPY.inviteBody}
            </Text>
            <View className="mt-1 flex-row gap-2">
                <Button
                    variant="white"
                    size="xl"
                    className="flex-1"
                    textClassName="text-body font-bold"
                    onPress={onOpen}
                >
                    {WRAPPED_COPY.open}
                </Button>
                <Button
                    variant="text"
                    shape="default"
                    size="xl"
                    className="bg-on-dark-fill rounded-lg px-4"
                    textClassName="text-on-dark text-body font-semibold"
                    onPress={onNotNow}
                >
                    {WRAPPED_COPY.notNow}
                </Button>
            </View>
        </>
    );
}
