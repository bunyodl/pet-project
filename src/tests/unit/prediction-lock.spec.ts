import { getPredictionLockDate, isPickingClosed, isPredictionsLocked } from '@/entities/prediction';
import {
    type FightPredictionAvailability,
    getFightPredictionAvailability,
} from '@/entities/prediction/lib/prediction-lock/get-fight-prediction-availability';
import { getPredictionCenterAction } from '@/entities/prediction/lib/prediction-lock/get-prediction-center-action';
import {
    getPredictionReadOnlyMessage,
    PREDICTION_CLOSED_MESSAGE,
    PREDICTION_FINISHED_MESSAGE,
} from '@/entities/prediction/lib/prediction-lock/prediction-messages';

const ONE_HOUR_MS = 60 * 60 * 1000;

describe('prediction-lock', () => {
    // Event starting 2026-07-20 20:00 in America/New_York (UTC-4 in July).
    const startsAt = '2026-07-21T00:00:00.000Z';
    const eventTime = '20:00:00';
    const eventDate = '2026-07-20';

    it('returns false when event schedule is unknown', () => {
        expect(isPredictionsLocked({ startsAt: null, eventTime: null, eventDate: null })).toBe(
            false,
        );
        expect(getPredictionLockDate({ date: null, time: eventTime, startsAt: null })).toBeNull();
        expect(
            getPredictionLockDate({ date: null, time: eventTime, startsAt: 'not-a-date' }),
        ).toBeNull();
    });

    it('locks one hour before the absolute start instant', () => {
        const lockDate = getPredictionLockDate({ date: eventDate, time: eventTime, startsAt });
        expect(lockDate?.toISOString()).toBe('2026-07-20T23:00:00.000Z');
    });

    it('returns false more than one hour before event start', () => {
        const now = new Date(new Date(startsAt).getTime() - ONE_HOUR_MS - 1);

        expect(isPredictionsLocked({ startsAt, eventTime, eventDate, now })).toBe(false);
    });

    it('returns true within one hour of event start', () => {
        const now = new Date(new Date(startsAt).getTime() - 30 * 60 * 1000);

        expect(isPredictionsLocked({ startsAt, eventTime, eventDate, now })).toBe(true);
    });

    it('locks at the start of the local event day, not the placeholder midnight, when the time is TBA', () => {
        const placeholder = '2026-07-20T04:00:00.000Z';
        const dayStart = new Date(2026, 6, 20);

        expect(
            getPredictionLockDate({ date: eventDate, time: null, startsAt: placeholder }),
        ).toEqual(dayStart);
        expect(
            isPredictionsLocked({
                startsAt: placeholder,
                eventTime: null,
                eventDate,
                now: new Date(dayStart.getTime() - 1),
            }),
        ).toBe(false);
        expect(
            isPredictionsLocked({
                startsAt: placeholder,
                eventTime: null,
                eventDate,
                now: dayStart,
            }),
        ).toBe(true);
    });

    it('marks finished fights separately from locked events', () => {
        const fight = {
            result: 'KO/TKO',
            winnerId: 1,
            fighter1Card: { id: 1 },
            fighter2Card: { id: 2 },
        } as never;

        expect(
            getFightPredictionAvailability({
                fight,
                startsAt,
                eventTime,
                eventDate,
            }),
        ).toBe('finished');
    });

    it('returns read-only message based on availability', () => {
        expect(getPredictionReadOnlyMessage('open')).toBeNull();
        expect(getPredictionReadOnlyMessage('locked')).toBe(PREDICTION_CLOSED_MESSAGE);
        expect(getPredictionReadOnlyMessage('finished')).toBe(PREDICTION_FINISHED_MESSAGE);
    });

    it('is open before the lock and locked from it for a pending fight', () => {
        const fight = {
            result: null,
            winnerId: null,
            fighter1Card: { id: 1 },
            fighter2Card: { id: 2 },
        } as never;
        const lockMs = new Date(startsAt).getTime() - ONE_HOUR_MS;

        expect(
            getFightPredictionAvailability({
                fight,
                startsAt,
                eventTime,
                eventDate,
                now: new Date(lockMs - 1),
            }),
        ).toBe('open');
        expect(
            getFightPredictionAvailability({
                fight,
                startsAt,
                eventTime,
                eventDate,
                now: new Date(lockMs),
            }),
        ).toBe('locked');
    });

    describe('isPickingClosed', () => {
        const lockMs = new Date(startsAt).getTime() - ONE_HOUR_MS;
        const event = {
            predictionsEnabled: true,
            status: 'scheduled',
            startsAt,
            time: eventTime,
            date: eventDate,
            cancelledFights: [],
        } as const;
        const fight = {
            id: 7,
            status: 'scheduled',
            result: null,
            winnerId: null,
            fighter1Card: { id: 1 },
            fighter2Card: { id: 2 },
        } as never;

        it('keeps an open bout open before the lock', () => {
            expect(isPickingClosed({ event, fight, now: lockMs - 1 })).toBe(false);
        });

        it('locks an upcoming bout once the lock time has passed', () => {
            expect(isPickingClosed({ event, fight, now: lockMs })).toBe(true);
        });

        it('locks an upcoming bout with no start time from the start of its day', () => {
            const dayEvent = { ...event, time: null, startsAt: '2026-07-20T04:00:00.000Z' };
            const dayStart = new Date(2026, 6, 20).getTime();

            expect(isPickingClosed({ event: dayEvent, fight, now: dayStart - 1 })).toBe(false);
            expect(isPickingClosed({ event: dayEvent, fight, now: dayStart })).toBe(true);
        });

        it.each([
            ['predictions are off', { ...event, predictionsEnabled: false }, fight],
            ['the event is finished', { ...event, status: 'finished' }, fight],
            ['the event is cancelled', { ...event, status: 'cancelled' }, fight],
            ['the bout is cancelled', { ...event, cancelledFights: [{ id: 7 }] }, fight],
            [
                'the bout is no longer scheduled',
                event,
                { ...(fight as object), status: 'finished' },
            ],
            ['the bout has a result', event, { ...(fight as object), winnerId: 1 }],
        ] as const)('locks before the lock time when %s', (_, closedEvent, closedFight) => {
            expect(
                isPickingClosed({
                    event: closedEvent,
                    fight: closedFight as never,
                    now: lockMs - 1,
                }),
            ).toBe(true);
        });
    });

    it.each<{
        isToggleOn: boolean;
        availability: FightPredictionAvailability;
        hasSavedPrediction: boolean;
        expected: string;
    }>([
        { isToggleOn: false, availability: 'open', hasSavedPrediction: false, expected: 'vs' },
        { isToggleOn: true, availability: 'finished', hasSavedPrediction: true, expected: 'vs' },
        {
            isToggleOn: true,
            availability: 'locked',
            hasSavedPrediction: true,
            expected: 'pick-readonly',
        },
        { isToggleOn: true, availability: 'locked', hasSavedPrediction: false, expected: 'locked' },
        { isToggleOn: true, availability: 'open', hasSavedPrediction: true, expected: 'edit' },
        { isToggleOn: true, availability: 'open', hasSavedPrediction: false, expected: 'predict' },
    ])(
        'center action: switch $isToggleOn, $availability, saved pick $hasSavedPrediction -> $expected',
        ({ isToggleOn, availability, hasSavedPrediction, expected }) => {
            expect(
                getPredictionCenterAction({
                    isToggleOn,
                    availability,
                    hasSavedPrediction,
                }),
            ).toBe(expected);
        },
    );
});
