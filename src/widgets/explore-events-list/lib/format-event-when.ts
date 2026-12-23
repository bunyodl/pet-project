import { SHORT_MONTH_NAMES } from '@/shared/lib/dates/month-names';

import { WEEKDAY_NAMES } from '../config/explore-events-config';
import type { EventMoment } from './get-event-moment';

const TIME_FORMAT = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
});

export function formatEventWhen(moment: EventMoment | null): string {
    if (!moment) {
        return 'Date to be announced';
    }

    const { date, hasTime } = moment;
    const day = `${WEEKDAY_NAMES[date.getDay()]}, ${SHORT_MONTH_NAMES[date.getMonth()]} ${date.getDate()}`;

    return hasTime ? `${day} · ${TIME_FORMAT.format(date)}` : day;
}
