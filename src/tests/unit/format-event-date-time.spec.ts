import {
    formatEventDateTime,
    getEventDateTime,
} from '@/entities/event/lib/format-event-date-time';

import { type Envelope, fixture } from '@/tests/mocks/fixtures';

interface RecordedEvent {
    date: string | null;
    time: string | null;
    startsAt: string | null;
}

const { date, time, startsAt } = fixture<Envelope<{ events: RecordedEvent[] }>>(
    'event/get-events/scheduled',
).data.events[0] as RecordedEvent;
// Recording: 2026-11-26T23:00:00Z, i.e. 3:00 PM in Los Angeles and
// 4:00 AM on the next day in Almaty.
const scheduledEvent = { date, time, startsAt };

describe('formatEventDateTime', () => {
    it('shows the start in the viewer time zone with the suffix', () => {
        const text = formatEventDateTime(scheduledEvent, 'America/Los_Angeles');

        expect(text).toContain('November 26, 2026');
        expect(text).toMatch(/3:00\s?PM/);
        expect(text?.endsWith(' (your time)')).toBe(true);
    });

    it('shows the viewer calendar day, which can differ from the event day', () => {
        const text = formatEventDateTime(scheduledEvent, 'Asia/Almaty');

        expect(text).toContain('November 27, 2026');
        expect(text).toMatch(/4:00\s?AM/);
    });

    it('is date only when the start time is not known', () => {
        expect(
            formatEventDateTime({ date: '2026-08-15', time: null, startsAt }),
        ).toBe('August 15, 2026');
    });

    it('is null when nothing is known', () => {
        expect(
            formatEventDateTime({ date: null, time: null, startsAt: null }),
        ).toBeNull();
    });
});

describe('getEventDateTime', () => {
    it('flags a localized start as local time, without the suffix', () => {
        const result = getEventDateTime(scheduledEvent, 'America/Los_Angeles');

        expect(result.isLocalTime).toBe(true);
        expect(result.text).not.toContain('(your time)');
    });
});
