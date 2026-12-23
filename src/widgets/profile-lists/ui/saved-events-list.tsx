import { Link } from 'expo-router';
import Bookmark from 'lucide-react-native/icons/bookmark';
import { View } from 'react-native';

import { useSavedEvents } from '@/features/save-event';

import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

import { PREVIEW_LIMIT, SAVED_EMPTY } from '../config/profile-lists-config';
import { sortSavedByDate } from '../lib/build-saved-rows';
import { SavedEventRow } from './saved-event-row';
import { SeeAllLink } from './see-all-link';

export function SavedEventsList() {
    const { events } = useSavedEvents();

    if (events.length === 0) {
        return (
            <EmptyState
                icon={Bookmark}
                title={SAVED_EMPTY.title}
                message={SAVED_EMPTY.message}
                className="pt-10"
            >
                <Link href={routes.eventsHub} asChild>
                    <Button size="xl">{SAVED_EMPTY.action}</Button>
                </Link>
            </EmptyState>
        );
    }

    return (
        <View>
            {sortSavedByDate(events, PREVIEW_LIMIT).map(event => (
                <SavedEventRow key={event.slug} event={event} />
            ))}
            <SeeAllLink />
        </View>
    );
}
