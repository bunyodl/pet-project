import { Link } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { track } from '@/shared/lib/analytics/analytics';
import { Icon } from '@/shared/ui/icon';
import { Logo } from '@/shared/ui/logo';
import { Text } from '@/shared/ui/text';

import { WRAPPED_COPY } from '../config/wrapped-copy';
import { useWrapped } from '../model/hooks/use-wrapped';

const MARK_HEIGHT = 22;

export function WrappedProfileRow() {
    const story = useWrapped();

    if (!story) return null;

    return (
        <Link
            href={routes.wrapped.slide(1)}
            asChild
            onPress={() => track('wrapped_opened', {})}
        >
            <Pressable
                role="link"
                className="border-border bg-card mx-4 mt-3.5 flex-row items-center gap-3 rounded-xl border p-3.5 active:opacity-70"
            >
                <View
                    aria-hidden
                    className="bg-navy greyball-border size-11 items-center justify-center rounded-none"
                >
                    <Logo variant="white-g" height={MARK_HEIGHT} />
                </View>
                <View className="min-w-0 flex-1 gap-0.5">
                    <Text className="text-body-lg text-ink font-semibold">
                        {WRAPPED_COPY.brand(story.year.year)}
                    </Text>
                    <Text className="text-caption text-text-muted">
                        {WRAPPED_COPY.profileRowMeta}
                    </Text>
                </View>
                <Icon as={ChevronRight} className="text-text-muted size-4.5" />
            </Pressable>
        </Link>
    );
}
