import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { focusManager, onlineManager } from '@tanstack/react-query';
import * as SecureStore from 'expo-secure-store';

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

    it('writes state for the next test', async () => {
        SecureStore.setItem('carried', 'over');
        await AsyncStorage.setItem('carried', 'over');
        onlineManager.setOnline(false);
        focusManager.setFocused(false);
    });

    it('starts every test empty and online', async () => {
        expect(SecureStore.getItem('carried')).toBeNull();
        expect(await AsyncStorage.getItem('carried')).toBeNull();
        expect(onlineManager.isOnline()).toBe(true);
        expect(focusManager.isFocused()).toBe(true);
    });
});

describe('netinfo mock', () => {
    it('returns an unsubscribe function from addEventListener', () => {
        const unsubscribe = NetInfo.addEventListener(() => {});
        expect(typeof unsubscribe).toBe('function');
    });
});
