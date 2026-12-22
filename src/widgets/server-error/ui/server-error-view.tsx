import { CircleAlert, RefreshCw } from 'lucide-react-native';
import { View } from 'react-native';

import { openLink } from '@/shared/lib/open-link';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { SUPPORT_MAIL_URL } from '../config/server-error-config';
import { useErrorCode } from '../model/hooks/use-error-code';
import { ErrorCodePill } from './error-code-pill';

type ServerErrorViewProps = {
    error: unknown;
    onRetry: () => void;
};

export function ServerErrorView({ error, onRetry }: ServerErrorViewProps) {
    const code = useErrorCode(error);

    return (
        <View className="bg-background flex-1 items-center px-8 pt-37.5">
            <View className="greyball-tile-border bg-loss-bg size-21 items-center justify-center">
                <Icon
                    as={CircleAlert}
                    strokeWidth={1.8}
                    className="text-loss size-9.5"
                />
            </View>
            <Text
                role="heading"
                className="mt-6 text-center text-[24px] leading-[1.2] font-bold"
            >
                Something Went Wrong
            </Text>
            <Text className="text-body-lg text-text-secondary mt-2.5 text-center">
                It's on our side, not yours. We've been notified and are looking
                into it.
            </Text>
            <View className="mt-7 gap-1.5 self-stretch">
                <Button onPress={onRetry}>
                    <Icon as={RefreshCw} strokeWidth={2} />
                    Try Again
                </Button>
                <Button
                    variant="ghost"
                    onPress={() => void openLink(SUPPORT_MAIL_URL)}
                >
                    Contact Support
                </Button>
            </View>
            <ErrorCodePill code={code} />
        </View>
    );
}
