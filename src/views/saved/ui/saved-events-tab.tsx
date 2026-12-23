import { View } from 'react-native';

import { useSavedEvents } from '@/features/save-event';

import { sortSavedEvents } from '../lib/sort-saved-events';
import { SavedEventRow } from './saved-event-row';
import { SavedEventsEmpty } from './saved-events-empty';

export function SavedEventsTab() {
    const { events } = useSavedEvents();

    if (events.length === 0) {
        return <SavedEventsEmpty />;
    }

    return (
        <View className="pt-3">
            {sortSavedEvents(events, new Date()).map(event => (
                <SavedEventRow key={event.slug} event={event} />
            ))}
        </View>
    );
}
