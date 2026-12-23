import { type Href, useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { routes } from '@/shared/config/routes';
import { IconButton } from '@/shared/ui/icon-button';
import { PinnedBack } from '@/shared/ui/pinned-back';

const MIN_TOP_PADDING = 56;

interface AuthBackHeaderProps {
    right?: ReactNode;
    fallbackHref?: Href;
}

export function AuthBackHeader({ right, fallbackHref = routes.home }: AuthBackHeaderProps) {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const goBack = () => (router.canGoBack() ? router.back() : router.replace(fallbackHref));

    return (
        <View
            className="flex-row items-center justify-between px-4"
            style={{ paddingTop: Math.max(insets.top, MIN_TOP_PADDING) }}
        >
            <PinnedBack>
                <IconButton icon={ArrowLeft} label="Back" onPress={goBack} />
            </PinnedBack>
            {right}
        </View>
    );
}
