import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { openMailApp } from '@/shared/lib/open-mail-app';
import { Button } from '@/shared/ui/button';
import { showToast } from '@/shared/ui/show-toast';
import { Text } from '@/shared/ui/text';

import { useResendCooldown } from '../model/hooks/use-resend-cooldown';
import { useResendMutation } from '../model/hooks/use-resend-mutation';
import { CheckInbox } from './check-inbox';
import { ResendButton } from './resend-button';

const REJECTED_MESSAGE = 'That link didn’t work. Send a new one.';

interface InboxStateProps {
    email: string | null;
    rejected: boolean;
}

export function InboxState({ email, rejected }: InboxStateProps) {
    const resend = useResendMutation();
    const cooldown = useResendCooldown(!rejected);

    const send = () => {
        if (!email || cooldown.seconds > 0 || resend.isPending) {
            return;
        }
        if (!requireOnline()) {
            return;
        }
        resend.mutate(email, {
            onSuccess: () => {
                cooldown.restart();
                showToast({ message: 'Link sent. Check your inbox.' });
            },
        });
    };

    const rejectedNotice = rejected && !resend.isSuccess ? REJECTED_MESSAGE : null;
    const notice = resend.isError ? resend.error.message : rejectedNotice;

    return (
        <View className="flex-1">
            <CheckInbox email={email} notice={notice} />
            <View className="gap-2.5 px-6 pb-10">
                <Button size="cta" onPress={() => void openMailApp()}>
                    Open Mail App
                </Button>
                {email ? (
                    <ResendButton
                        seconds={cooldown.seconds}
                        loading={resend.isPending}
                        onPress={send}
                    />
                ) : null}
                <Link href={routes.signUp()} replace asChild>
                    <Pressable role="link" className="min-h-11 items-center justify-center">
                        <Text className="text-body text-primary-text font-medium">
                            Use a Different Email
                        </Text>
                    </Pressable>
                </Link>
            </View>
        </View>
    );
}
