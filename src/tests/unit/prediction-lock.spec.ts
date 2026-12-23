import { getPredictionLockDate, isPredictionsLocked } from '@/entities/prediction';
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

    it('returns false when event schedule is unknown', () => {
        expect(isPredictionsLocked({ startsAt: null, eventTime: null })).toBe(false);
        expect(getPredictionLockDate(null, eventTime)).toBeNull();
        expect(getPredictionLockDate('not-a-date', eventTime)).toBeNull();
    });

    it('locks one hour before the absolute start instant', () => {
        const lockDate = getPredictionLockDate(startsAt, eventTime);
        expect(lockDate?.toISOString()).toBe('2026-07-20T23:00:00.000Z');
    });

    it('returns false more than one hour before event start', () => {
        const now = new Date(new Date(startsAt).getTime() - ONE_HOUR_MS - 1);

        expect(isPredictionsLocked({ startsAt, eventTime, now })).toBe(false);
    });

    it('returns true within one hour of event start', () => {
        const now = new Date(new Date(startsAt).getTime() - 30 * 60 * 1000);

        expect(isPredictionsLocked({ startsAt, eventTime, now })).toBe(true);
    });

    it('locks at startsAt itself when the start time is TBA', () => {
        const dayStart = '2026-07-20T04:00:00.000Z';

        const justBefore = new Date(new Date(dayStart).getTime() - 1);
        expect(
            isPredictionsLocked({
                startsAt: dayStart,
                eventTime: null,
                now: justBefore,
            }),
        ).toBe(false);

        const atStart = new Date(dayStart);
        expect(
            isPredictionsLocked({
                startsAt: dayStart,
                eventTime: null,
                now: atStart,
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
                now: new Date(lockMs - 1),
            }),
        ).toBe('open');
        expect(
            getFightPredictionAvailability({
                fight,
                startsAt,
                eventTime,
                now: new Date(lockMs),
            }),
        ).toBe('locked');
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
