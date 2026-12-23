// The store keeps its cookie in memory, so each test loads a fresh copy.
function loadStore() {
    jest.resetModules();
    return {
        store: require('@/shared/lib/session/session-store') as typeof import('@/shared/lib/session/session-store'),
        secureStore:
            require('expo-secure-store') as typeof import('@/tests/mocks/expo-secure-store'),
    };
}

describe('session store', () => {
    it('returns the cookie that was set and keeps it in secure storage', async () => {
        const { store, secureStore } = loadStore();
        await store.setSessionCookie('name=fake-cookie');

        expect(await store.getSessionCookie()).toBe('name=fake-cookie');
        expect(await secureStore.getItemAsync('greyball.session-cookie')).toBe('name=fake-cookie');
    });

    it('endSession deletes the cookie and tells listeners once', async () => {
        const { store } = loadStore();
        const listener = jest.fn();
        store.onSessionEnded(listener);
        await store.setSessionCookie('name=fake-cookie');

        await store.endSession();
        await store.endSession();

        expect(await store.getSessionCookie()).toBeNull();
        expect(listener).toHaveBeenCalledTimes(1);
    });

    it('endSession tells nobody when nothing is stored', async () => {
        const { store } = loadStore();
        const listener = jest.fn();
        store.onSessionEnded(listener);

        await store.endSession();

        expect(listener).not.toHaveBeenCalled();
    });

    it('keeps the cookie out of device backups', async () => {
        const { store, secureStore } = loadStore();
        await store.setSessionCookie('name=fake-cookie');

        expect(secureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY).not.toBe(secureStore.WHEN_UNLOCKED);
        expect(secureStore.__accessibilityOf('greyball.session-cookie')).toBe(
            secureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
        );
    });

    it('keeps a cookie stored before the update signed in and moves it to this device only', async () => {
        const { store, secureStore } = loadStore();
        await secureStore.setItemAsync('greyball.session-cookie', 'name=old-cookie');
        expect(secureStore.__accessibilityOf('greyball.session-cookie')).toBe(
            secureStore.WHEN_UNLOCKED,
        );

        expect(await store.getSessionCookie()).toBe('name=old-cookie');
        expect(await secureStore.getItemAsync('greyball.session-cookie')).toBe('name=old-cookie');
        expect(secureStore.__accessibilityOf('greyball.session-cookie')).toBe(
            secureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
        );
    });

    it('treats a failing secure-store read as no session', async () => {
        const { store, secureStore } = loadStore();
        secureStore.__failNextRead(new Error('keychain unavailable'));

        expect(await store.getSessionCookie()).toBeNull();
    });

    it('reads the keychain again after a failed read', async () => {
        const { store, secureStore } = loadStore();
        await secureStore.setItemAsync('greyball.session-cookie', 'name=fake-cookie');
        secureStore.__failNextRead(new Error('keychain locked'));

        expect(await store.getSessionCookie()).toBeNull();
        expect(await store.getSessionCookie()).toBe('name=fake-cookie');
    });
});
