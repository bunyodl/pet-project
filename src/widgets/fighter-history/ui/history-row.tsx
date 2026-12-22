import { Link } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { Icon } from '@/shared/ui/icon';
import { Tag } from '@/shared/ui/tag';
import { Text } from '@/shared/ui/text';

import { formatShortDate } from '../lib/format-short-date';
import type { HistoryRow as HistoryRowData } from '../types/history.type';
import { ResultCircle } from './result-circle';

export function HistoryRow({ row }: { row: HistoryRowData }) {
    const eventLine = [
        row.eventName,
        row.date ? formatShortDate(row.date) : null,
    ]
        .filter(Boolean)
        .join(' · ');

    return (
        <Link href={routes.event(row.eventSlug)} asChild>
            <Pressable
                role="link"
                aria-label={`vs. ${row.opponentName}, ${eventLine}`}
                className="border-divider flex-row gap-3.5 border-b py-3.5 active:opacity-70"
            >
                <ResultCircle result={row.result} />
                <View className="min-w-0 flex-1 gap-0.75">
                    <View className="flex-row items-center gap-1.5">
                        <Text
                            numberOfLines={1}
                            className="text-body text-ink shrink font-semibold"
                        >
                            {`vs. ${row.opponentName}`}
                        </Text>
                        {row.isForTitle ? (
                            <Tag variant="gold" label="TITLE" />
                        ) : null}
                    </View>
                    {row.method ? (
                        <Text className="text-caption text-text-secondary">
                            {row.method}
                        </Text>
                    ) : null}
                    <Text
                        numberOfLines={1}
                        className="text-micro text-text-muted"
                    >
                        {eventLine}
                    </Text>
                </View>
                <Icon
                    as={ChevronRight}
                    className="text-icon-muted size-4.5 self-center"
                />
            </Pressable>
        </Link>
    );
}
