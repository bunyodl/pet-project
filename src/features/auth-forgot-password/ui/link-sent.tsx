import { Send } from 'lucide-react-native';
import { View } from 'react-native';

import { openMailApp } from '@/shared/lib/open-mail-app';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';
import { Typography } from '@/shared/ui/typography-comp';

const TILE_CORNERS =
    'rounded-tl-[24px] rounded-tr-[8px] rounded-br-[24px] rounded-bl-[8px]';

type LinkSentProps = {
    email: string;
    onResend: () => void;
};

export function LinkSent({ email, onResend }: LinkSentProps) {
    return (
        <View className="flex-1">
            <View className="flex-1 items-center px-6 pt-22.5">
                <View
                    className={`bg-primary-tint size-22 items-center justify-center ${TILE_CORNERS}`}
                >
                    <Icon
                        as={Send}
                        stroke="light"
                        className="text-primary size-10"
                    />
                </View>
                <Typography
                    variant="title"
                    as="h1"
                    className="mt-7 text-center"
                >
                    Link Sent
                </Typography>
                <Typography
                    variant="body-lg"
                    className="text-text-secondary mt-3 text-center"
                >
                    If an account exists for{' '}
                    <Text className="text-ink font-semibold">{email}</Text>, a
                    reset link is on its way. It expires in 30 minutes.
                </Typography>
                <Typography
                    variant="body-sm"
                    className="text-text-muted mt-4 text-center"
                >
                    Opening it on this phone brings you straight back to the
                    app.
                </Typography>
            </View>
            <View className="gap-2.5 px-6 pb-10">
                <Button size="cta" onPress={() => void openMailApp()}>
                    Open Mail App
                </Button>
                <Button
                    variant="link"
                    className="h-12 w-full"
                    textClassName="text-body font-medium"
                    onPress={onResend}
                >
                    Didn’t get it? Resend
                </Button>
            </View>
        </View>
    );
}
