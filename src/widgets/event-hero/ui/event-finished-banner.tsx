import { type Href, Link } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { useEventPicksSummary } from '../model/hooks/use-event-picks-summary';

const BANNER = 'bg-primary-soft min-h-11 flex-row items-center gap-3 rounded-xl px-4 py-3.5';

function breakdownHref(eventSlug: string): Href | null {
    if (isFeatureEnabled('recap')) {
        return routes.recap(eventSlug);
    }
    return isFeatureEnabled('myPredictions') ? routes.predictions : null;
}

export function EventFinishedBanner({ eventSlug }: { eventSlug: string }) {
    const summary = useEventPicksSummary(eventSlug);

    if (!summary) {
        return null;
    }

    const href = breakdownHref(eventSlug);
    const body = (
        <>
            <Text className="font-display text-number-cell text-primary-text">
                {`${summary.correct}/${summary.total}`}
            </Text>
            <View className="flex-1">
                <Text className="text-body text-ink font-semibold">Your picks on this card</Text>
                <Text className="text-caption text-text-muted">
                    {href ? `+${summary.xp} XP · see the breakdown` : `+${summary.xp} XP`}
                </Text>
            </View>
        </>
    );

    return (
        <View className="px-4 pt-4.5">
            {href ? (
                <Link href={href} asChild>
                    <Pressable role="link" className={`${BANNER} active:opacity-70`}>
                        {body}
                        <Icon as={ChevronRight} className="text-text-muted" />
                    </Pressable>
                </Link>
            ) : (
                <View className={BANNER}>{body}</View>
            )}
        </View>
    );
}
