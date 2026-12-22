import { cva } from 'class-variance-authority';
import { Link } from 'expo-router';
import { Bookmark } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import type { SavedEvent } from '@/shared/api/mock/saved/saved-event';
import { routes } from '@/shared/config/routes';
import { DateTile } from '@/shared/ui/date-tile';
import { IconButton } from '@/shared/ui/icon-button';
import { Text } from '@/shared/ui/text';

import { getTileDate } from '../lib/get-tile-date';
import { useSavedEventRow } from '../model/hooks/use-saved-event-row';

const statusVariants = cva('text-caption font-medium', {
    variants: {
        tone: {
            reminder: 'text-win',
            none: 'text-text-muted',
            results: 'text-primary-text',
        },
    },
});

export function SavedEventRow({ event }: { event: SavedEvent }) {
    const { status, remove } = useSavedEventRow(event);
    const tile = getTileDate(event.date);

    return (
        <View className="border-divider flex-row items-center gap-3.5 border-b py-3.5">
            <Link href={routes.event(event.slug)} asChild>
                <Pressable
                    role="link"
                    className="min-w-0 flex-1 flex-row items-center gap-3.5 active:opacity-70"
                >
                    <DateTile
                        month={tile?.month ?? 'TBA'}
                        day={tile?.day ?? '—'}
                        size="lg"
                    />
                    <View className="min-w-0 flex-1 gap-[3px]">
                        <Text
                            numberOfLines={1}
                            className="text-body-lg text-ink leading-tight font-semibold"
                        >
                            {event.name}
                        </Text>
                        {event.place ? (
                            <Text
                                numberOfLines={1}
                                className="text-caption text-text-muted"
                            >
                                {event.place}
                            </Text>
                        ) : null}
                        <Text className={statusVariants({ tone: status.tone })}>
                            {status.label}
                        </Text>
                    </View>
                </Pressable>
            </Link>
            <IconButton
                variant="saved"
                icon={Bookmark}
                label="Remove from saved"
                pressed
                onPress={() => void remove()}
            />
        </View>
    );
}
