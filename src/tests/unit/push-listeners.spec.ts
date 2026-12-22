import { startPushListeners } from '@/features/push-notifications/model/push-listeners';
import type {
    NotificationsPort,
    PushMessage,
} from '@/features/push-notifications/types/push-notifications.type';

type Listener = (message: PushMessage) => void;

function fakePort(lastResponse: PushMessage | null = null) {
    const received = new Set<Listener>();
    const responses = new Set<Listener>();
    const port: NotificationsPort = {
        getPermission: jest.fn(async () => 'granted' as const),
        getDevicePushToken: jest.fn(async () => ({
            ok: false as const,
            reason: 'not used',
        })),
        addReceivedListener: listener => {
            received.add(listener);
            return () => received.delete(listener);
        },
        addResponseListener: listener => {
            responses.add(listener);
            return () => responses.delete(listener);
        },
        getLastResponse: jest.fn(() => lastResponse),
        scheduleLocal: jest.fn(async () => 'id'),
    };
    return {
        port,
        receive: (message: PushMessage) => {
            for (const listener of received) listener(message);
        },
        tap: (message: PushMessage) => {
            for (const listener of responses) listener(message);
        },
        listenerCount: () => received.size + responses.size,
    };
}

const message = (id: string, url?: unknown): PushMessage => ({
    id,
    title: 'Main card starting',
    body: 'UFC 300 is live',
    data: url === undefined ? {} : { url },
});

describe('startPushListeners', () => {
    it('shows each foreground notification once and stops on cleanup', () => {
        const fake = fakePort();
        const onForeground = jest.fn();
        const stop = startPushListeners(fake.port, {
            onForeground,
            onOpen: jest.fn(),
        });

        fake.receive(message('a'));
        fake.receive(message('a'));
        fake.receive(message('b'));
        expect(onForeground.mock.calls.map(([m]) => m.id)).toEqual(['a', 'b']);

        stop();
        expect(fake.listenerCount()).toBe(0);
    });

    it('routes a tap to its in-app path, anything else to Home (null)', () => {
        const fake = fakePort();
        const onOpen = jest.fn();
        startPushListeners(fake.port, { onForeground: jest.fn(), onOpen });

        fake.tap(message('a', '/leaderboard'));
        fake.tap(message('a', '/leaderboard'));
        fake.tap(message('b', 'https://evil.example/leaderboard'));
        fake.tap(message('c'));
        expect(onOpen.mock.calls).toEqual([['/leaderboard'], [null], [null]]);
    });

    it('opens the cold-start tap once, even when it is delivered again', () => {
        const coldStart = message('cold', '/events/ufc-300');
        const fake = fakePort(coldStart);
        const onOpen = jest.fn();
        startPushListeners(fake.port, { onForeground: jest.fn(), onOpen });

        fake.tap(coldStart);
        expect(fake.port.getLastResponse).toHaveBeenCalledTimes(1);
        expect(onOpen.mock.calls).toEqual([['/events/ufc-300']]);
    });
});
