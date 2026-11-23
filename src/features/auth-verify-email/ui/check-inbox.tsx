import { Mail } from 'lucide-react-native';
import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';
import { Typography } from '@/shared/ui/typography-comp';

import { TILE_CORNERS } from '../config/tile-corners';

type CheckInboxProps = {
    email: string | null;
    notice: string | null;
};

export function CheckInbox({ email, notice }: CheckInboxProps) {
    return (
        <View className="flex-1 items-center px-6 pt-37.5">
            <View
                className={`bg-primary-tint size-22 items-center justify-center ${TILE_CORNERS}`}
            >
                <Icon
                    as={Mail}
                    stroke="light"
                    className="text-primary size-10"
                />
            </View>
            <Typography variant="title" as="h1" className="mt-7 text-center">
                Check Your Inbox
            </Typography>
            <Typography
                variant="body-lg"
                className="text-text-secondary mt-3 text-center"
            >
                {email ? (
                    <>
                        We sent a confirmation link to{'\n'}
                        <Text className="text-ink font-semibold">{email}</Text>.
                        Tap it to activate your account.
                    </>
                ) : (
                    'We sent a confirmation link to your email. Tap it to activate your account.'
                )}
            </Typography>
            {notice ? (
                <Banner variant="error" message={notice} className="mt-6" />
            ) : null}
        </View>
    );
}
