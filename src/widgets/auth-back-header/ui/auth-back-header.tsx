import { type Href, useRouter } from 'expo-router';
import ArrowLeft from 'lucide-react-native/icons/arrow-left';
import X from 'lucide-react-native/icons/x';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { routes } from '@/shared/config/routes';
import { IconButton } from '@/shared/ui/icon-button';
import { PinnedBack } from '@/shared/ui/pinned-back';

import { MIN_TOP_PADDING } from '../config/auth-back-header-config';

interface AuthBackHeaderProps {
    right?: ReactNode;
    fallbackHref?: Href;
    label?: string;
    cancel?: boolean;
}

export function AuthBackHeader({
    right,
    fallbackHref = routes.home,
    label,
    cancel = false,
}: AuthBackHeaderProps) {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const leave = () => {
        if (!cancel && router.canGoBack()) {
            router.back();
            return;
        }
        router.replace(fallbackHref);
    };

    return (
        <View
            className="flex-row items-center justify-between px-4"
            style={{ paddingTop: Math.max(insets.top, MIN_TOP_PADDING) }}
        >
            <PinnedBack>
                <IconButton
                    icon={cancel ? X : ArrowLeft}
                    label={label ?? (cancel ? 'Cancel' : 'Back')}
                    onPress={leave}
                />
            </PinnedBack>
            {right}
        </View>
    );
}
