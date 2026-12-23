import { useLocalSearchParams, useRouter } from 'expo-router';
import { View } from 'react-native';

import {
    useWrappedInvite,
    WRAPPED_COPY,
    WRAPPED_INVITE_FROM_STORY,
    WrappedInviteBody,
    type WrappedStory,
} from '@/features/wrapped';

import { routes } from '@/shared/config/routes';
import { track } from '@/shared/lib/analytics/analytics';
import { Text } from '@/shared/ui/text';

import { WrappedBackground } from './wrapped-background';

export function WrappedInviteScreen({ story }: { story: WrappedStory }) {
    const router = useRouter();
    const { dismiss } = useWrappedInvite();
    const { from } = useLocalSearchParams<{ from?: string }>();

    return (
        <View className="bg-navy flex-1 overflow-hidden">
            <WrappedBackground />
            <View className="pb-safe-offset-10 pt-safe-offset-10 flex-1 justify-center gap-3 px-7">
                <Text className="text-micro text-on-dark/80 font-bold tracking-[1.2px]">
                    {WRAPPED_COPY.label}
                </Text>
                <WrappedInviteBody
                    year={story.year.year}
                    onOpen={() => {
                        dismiss();
                        if (from !== WRAPPED_INVITE_FROM_STORY) {
                            track('wrapped_opened', {});
                        }
                        router.replace(routes.wrapped.slide(1));
                    }}
                    onNotNow={() => {
                        dismiss();
                        router.navigate(routes.home);
                    }}
                />
            </View>
        </View>
    );
}
