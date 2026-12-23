import { Link } from 'expo-router';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { Pressable, View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { FINISHED_BANNER } from '../config/event-hero-config';
import { getBreakdownHref } from '../lib/get-breakdown-href';
import { useEventPicksSummary } from '../model/hooks/use-event-picks-summary';

export function EventFinishedBanner({ eventSlug }: { eventSlug: string }) {
    const summary = useEventPicksSummary(eventSlug);

    if (!summary) {
        return null;
    }

    const href = getBreakdownHref(eventSlug);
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
                    <Pressable role="link" className={`${FINISHED_BANNER} active:opacity-70`}>
                        {body}
                        <Icon as={ChevronRight} className="text-text-muted" />
                    </Pressable>
                </Link>
            ) : (
                <View className={FINISHED_BANNER}>{body}</View>
            )}
        </View>
    );
}
