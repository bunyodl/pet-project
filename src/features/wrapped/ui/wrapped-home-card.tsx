import { useRouter } from 'expo-router';
import X from 'lucide-react-native/icons/x';
import { View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { track } from '@/shared/lib/analytics/analytics';
import { IconButton } from '@/shared/ui/icon-button';
import { Text } from '@/shared/ui/text';

import { CARD_GLOW_SIZE, DISMISS_HIT_SLOP } from '../config/home-card-config';
import { WRAPPED_COPY } from '../config/wrapped-copy';
import { useWrappedInvite } from '../model/hooks/use-wrapped-invite';
import { WrappedGlow } from './wrapped-glow';
import { WrappedInviteBody } from './wrapped-invite-body';

export function WrappedHomeCard() {
    const router = useRouter();
    const { story, visible, dismiss } = useWrappedInvite();

    if (!story || !visible) {
        return null;
    }

    const open = () => {
        dismiss();
        track('wrapped_opened', {});
        router.push(routes.wrapped.slide(1));
    };

    return (
        <View className="bg-navy greyball-hero-border mx-4 mt-5 overflow-hidden rounded-none">
            <View
                aria-hidden
                pointerEvents="none"
                className="absolute -top-15 -right-15 opacity-60"
            >
                <WrappedGlow size={CARD_GLOW_SIZE} />
            </View>
            <View className="gap-3 p-4.5">
                <View className="flex-row items-center justify-between">
                    <Text className="text-micro text-on-dark/80 font-bold tracking-[1.2px]">
                        {WRAPPED_COPY.label}
                    </Text>
                    <IconButton
                        icon={X}
                        label={WRAPPED_COPY.dismiss}
                        variant="dark"
                        className="size-9"
                        hitSlop={DISMISS_HIT_SLOP}
                        onPress={dismiss}
                    />
                </View>
                <WrappedInviteBody year={story.year.year} onOpen={open} onNotNow={dismiss} />
            </View>
        </View>
    );
}
