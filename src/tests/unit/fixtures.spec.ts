import {
    fixture,
    isEnvelope,
    isErrorFixture,
    listFixtures,
} from '@/tests/mocks/fixtures';

// The recordings in reference/api/fixtures (GM-008a, GM-018a; RULINGS R58,
// R64), by entity.
const expected = [
    'contact/post-support-request/success',
    'event/get-event-details/cancelled',
    'event/get-event-details/error-unknown-slug',
    'event/get-event-details/finished',
    'event/get-event-details/scheduled-predictions',
    'event/get-event/by-id',
    'event/get-event/error-unknown-id',
    'event/get-events/featured',
    'event/get-events/finished',
    'event/get-events/no-pagination',
    'event/get-events/scheduled',
    'event/get-events/search-fullname',
    'event/get-fight/error-unknown-id',
    'event/get-fight/finished',
    'fighter/get-fighter-details/error-unknown-slug',
    'fighter/get-fighter-details/many-records',
    'fighter/get-fighters/search',
    'organization/get-organization-details/error-unknown-slug',
    'organization/get-organization-details/ufc',
    'organization/get-organization-events/cancelled',
    'organization/get-organization-events/empty',
    'organization/get-organization-events/error-no-status',
    'organization/get-organization-events/finished',
    'organization/get-organization-events/finished-and-cancelled',
    'organization/get-organization-events/scheduled',
    'organization/get-organizations/list',
    'prediction/get-event-prediction-stats/error-unknown-slug',
    'prediction/get-event-prediction-stats/with-votes',
    'prediction/get-event-prediction-stats/without-votes',
    'prediction/get-fight-prediction-stats/with-votes',
    'prediction/get-predictions-me-profile/error-signed-out',
    'region/get-regions/all',
    'user/auth-get-session/signed-out',
];

const unknownIdErrors = expected.filter(id =>
    id.split('/')[2]?.startsWith('error-unknown-'),
);

describe('fixtures', () => {
    it('lists every recorded fixture, and each one loads', () => {
        const ids = listFixtures();
        expect(ids).toEqual([...ids].sort());
        expect(ids).toEqual(expect.arrayContaining(expected));
        for (const id of expected) {
            expect(() => fixture(id)).not.toThrow();
        }
    });

    it('wraps every success body outside user/ in an envelope', () => {
        const successes = expected.filter(
            id => !id.startsWith('user/') && !isErrorFixture(id),
        );
        expect(successes.length).toBeGreaterThan(0);
        for (const id of successes) {
            expect({ id, envelope: isEnvelope(fixture(id)) }).toEqual({
                id,
                envelope: true,
            });
        }
    });

    it('answers unknown ids with 422 and core code 1000', () => {
        expect(unknownIdErrors).toHaveLength(6);
        for (const id of unknownIdErrors) {
            expect(fixture(id)).toMatchObject({
                code: 422,
                data: { code: 1000 },
            });
        }
    });

    it('classes errors by file name or envelope code', () => {
        expect(isErrorFixture('event/get-events/no-pagination')).toBe(true);
        expect(isErrorFixture('event/get-events/scheduled')).toBe(false);
        expect(
            isErrorFixture(
                'prediction/get-predictions-me-profile/error-signed-out',
            ),
        ).toBe(true);
    });

    it('records the signed-out session as null', () => {
        expect(fixture('user/auth-get-session/signed-out')).toBeNull();
    });

    it('parses afresh on every call', () => {
        const first = fixture<{ code: number }>('event/get-events/scheduled');
        first.code = 0;
        expect(fixture('event/get-events/scheduled')).toMatchObject({
            code: 200,
        });
    });

    it('names the known cases of the operation for an unknown id', () => {
        expect(() => fixture('event/get-events/nope')).toThrow(
            'Unknown fixture "event/get-events/nope". Fixtures of ' +
                'event/get-events: event/get-events/featured, ' +
                'event/get-events/finished, event/get-events/no-pagination, ' +
                'event/get-events/scheduled, event/get-events/search-fullname',
        );
        expect(() => fixture('../../package')).toThrow('Unknown fixture');
    });
});
