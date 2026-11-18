import { getEventDateParts } from '@/entities/event';

import { type Envelope, fixture } from '@/tests/mocks/fixtures';

interface RecordedEvent {
    date: string | null;
    time: string | null;
    startsAt: string | null;
}

const { date, time, startsAt } = fixture<Envelope<{ events: RecordedEvent[] }>>(
    'event/get-events/scheduled',
).data.events[0] as RecordedEvent;
// Recording: 2026-11-26T23:00:00Z, i.e. Nov 26 in Los Angeles and
// Nov 27 in Almaty.
const scheduledEvent = { date, time, startsAt };

describe('getEventDateParts', () => {
    it('gives the day in the viewer time zone', () => {
        expect(
            getEventDateParts(scheduledEvent, 'America/Los_Angeles'),
        ).toEqual({ year: 2026, month: 'Nov', day: 26 });
        expect(getEventDateParts(scheduledEvent, 'Asia/Almaty')).toEqual({
            year: 2026,
            month: 'Nov',
            day: 27,
        });
    });

    it('falls back to the announced date when the start time is not known', () => {
        expect(
            getEventDateParts(
                { date: '2026-08-15', time: null, startsAt },
                'Asia/Almaty',
            ),
        ).toEqual({ year: 2026, month: 'Aug', day: 15 });
    });

    it('is null when nothing is known', () => {
        expect(
            getEventDateParts({ date: null, time: null, startsAt: null }),
        ).toBeNull();
    });
});
