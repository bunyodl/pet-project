import type { SavedEvent } from '@/shared/api/mock/saved/saved-event';
import { entityHref } from '@/shared/config/entity-href';
import { DateTile } from '@/shared/ui/date-tile';
import { ListRow } from '@/shared/ui/list-row';

import { KIND_TAG } from '../config/profile-lists-config';
import { buildSavedMeta, getSavedTile } from '../lib/build-saved-rows';
import { useSavedReminderOn } from '../model/hooks/use-saved-reminder-on';
import { KindTag } from './kind-tag';

export function SavedEventRow({ event }: { event: SavedEvent }) {
    const reminderOn = useSavedReminderOn(event);
    const tile = getSavedTile(event.date);

    return (
        <ListRow
            href={entityHref.event(event.slug)}
            leading={<DateTile month={tile.month} day={tile.day} size="sm" />}
            title={event.name}
            meta={buildSavedMeta(event.place, reminderOn)}
            trailing={<KindTag label={KIND_TAG.event} />}
        />
    );
}
