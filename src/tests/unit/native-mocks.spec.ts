import NetInfo from '@react-native-community/netinfo';
import { focusManager, onlineManager } from '@tanstack/react-query';
import * as SecureStore from 'expo-secure-store';
import { createMMKV } from 'react-native-mmkv';

import { __failNextRead } from '@/tests/mocks/expo-secure-store';

describe('expo-secure-store mock', () => {
    it('reads a written value back until it is deleted', async () => {
        await SecureStore.setItemAsync('session.cookie', 'fake-value');
        expect(await SecureStore.getItemAsync('session.cookie')).toBe(
            'fake-value',
        );
        expect(SecureStore.getItem('session.cookie')).toBe('fake-value');

        await SecureStore.deleteItemAsync('session.cookie');
        expect(await SecureStore.getItemAsync('session.cookie')).toBeNull();
    });

    it('rejects a key the real module refuses', async () => {
        await expect(SecureStore.setItemAsync('bad key', 'x')).rejects.toThrow(
            'Invalid key provided to SecureStore',
        );
        expect(() => SecureStore.setItem('a/b', 'x')).toThrow(
            'Invalid key provided to SecureStore',
        );
    });

    it('fails the next read on request', async () => {
        const error = new Error('User canceled the authentication');
        __failNextRead(error);
        await expect(SecureStore.getItemAsync('key')).rejects.toBe(error);
        expect(await SecureStore.getItemAsync('key')).toBeNull();
    });

    it('writes state for the next test', () => {
        SecureStore.setItem('carried', 'over');
        createMMKV({ id: 'a' }).set('carried', 'over');
        onlineManager.setOnline(false);
        focusManager.setFocused(false);
    });

    it('starts every test empty and online', () => {
        expect(SecureStore.getItem('carried')).toBeNull();
        expect(createMMKV({ id: 'a' }).contains('carried')).toBe(false);
        expect(onlineManager.isOnline()).toBe(true);
        expect(focusManager.isFocused()).toBe(true);
    });
});

describe('react-native-mmkv mock', () => {
    it('keeps one store per id', () => {
        const a = createMMKV({ id: 'a' });
        const b = createMMKV({ id: 'b' });
        a.set('key', 'from a');

        expect(b.contains('key')).toBe(false);
        expect(b.getString('key')).toBeUndefined();
        expect(createMMKV({ id: 'a' }).getString('key')).toBe('from a');
        expect(a.getAllKeys()).toEqual(['key']);

        a.remove('key');
        expect(a.contains('key')).toBe(false);
        b.set('one', 1);
        b.clearAll();
        expect(b.getAllKeys()).toEqual([]);
    });
});

describe('netinfo mock', () => {
    it('returns an unsubscribe function from addEventListener', () => {
        const unsubscribe = NetInfo.addEventListener(() => {});
        expect(typeof unsubscribe).toBe('function');
    });
});
