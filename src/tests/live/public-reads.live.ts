import { assertLive, LIVE_API_URL, pause } from './live-env';

interface LiveBody {
    code: number;
    // biome-ignore lint/suspicious/noExplicitAny: raw server JSON, checked by the assertions
    data: any;
}

async function get(path: string) {
    assertLive();
    const response = await fetch(`${LIVE_API_URL}${path}`);
    const text = await response.text();
    return { status: response.status, body: JSON.parse(text) as LiveBody };
}

describe('public reads on dev', () => {
    afterEach(() => pause(300));

    it('lists regions', async () => {
        const { status, body } = await get('/regions');
        expect(status).toBe(200);
        expect(body.code).toBe(200);
        expect(body.data.regions.length).toBeGreaterThan(0);
    });

    it('lists scheduled events', async () => {
        const { body } = await get('/events?status=scheduled&limit=3&offset=0');
        expect(Array.isArray(body.data.events)).toBe(true);
        expect(typeof body.data.eventCount).toBe('number');
    });

    it('answers an unknown event slug with 422 and code 1000', async () => {
        const { status, body } = await get(
            '/events/no-such-event-slug-000/details',
        );
        expect(status).toBe(422);
        expect(body.data.code).toBe(1000);
    });

    it('has no session without a cookie', async () => {
        const { body } = await get('/auth/get-session');
        expect(body).toBeNull();
    });
});
