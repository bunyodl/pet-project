import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';

import { openLink } from '@/shared/lib/open-link';

jest.mock('expo-web-browser', () => ({ openBrowserAsync: jest.fn() }));
jest.mock('expo-linking', () => ({ openURL: jest.fn() }));

const openBrowser = jest.mocked(WebBrowser.openBrowserAsync);
const openUrl = jest.mocked(Linking.openURL);

beforeEach(() => {
    jest.resetAllMocks();
});

describe('openLink', () => {
    it('opens a web URL unchanged in the browser', async () => {
        await expect(openLink('https://www.ufc.com/event')).resolves.toBe(true);
        expect(openBrowser).toHaveBeenCalledWith('https://www.ufc.com/event');
    });

    it('adds https:// to a value without a scheme', async () => {
        await expect(openLink('ufc.com/tickets')).resolves.toBe(true);
        expect(openBrowser).toHaveBeenCalledWith('https://ufc.com/tickets');
    });

    it('sends mailto: to the mail app, not the browser', async () => {
        await expect(openLink('mailto:support@greyball.com')).resolves.toBe(true);
        expect(openUrl).toHaveBeenCalledWith('mailto:support@greyball.com');
        expect(openBrowser).not.toHaveBeenCalled();
    });

    it.each(['message://', 'mailto:'])('opens the mail app itself for %p', async uri => {
        await expect(openLink(uri)).resolves.toBe(true);
        expect(openUrl).toHaveBeenCalledWith(uri);
        expect(openBrowser).not.toHaveBeenCalled();
    });

    it('sends an otpauth://totp/ link to the authenticator app', async () => {
        const uri = 'otpauth://totp/Greyball:a%40b.com?secret=JBSWY3DPEHPK3PXP&issuer=Greyball';
        await expect(openLink(uri)).resolves.toBe(true);
        expect(openUrl).toHaveBeenCalledWith(uri);
        expect(openBrowser).not.toHaveBeenCalled();
    });

    it.each([
        'Paramount',
        'otpauth://hotp/x?secret=A',
        'otpauth://totp/',
        'otpauth://totp/a b',
        'localhost',
        'tel:+123',
        'javascript:alert(1)',
        'mailto:a@b.com?subject=x',
        'message://inbox',
        '',
        null,
    ])('opens nothing for %p', async value => {
        await expect(openLink(value)).resolves.toBe(false);
        expect(openBrowser).not.toHaveBeenCalled();
        expect(openUrl).not.toHaveBeenCalled();
    });

    it('resolves false when the browser call throws', async () => {
        openBrowser.mockRejectedValue(new Error('no browser'));
        await expect(openLink('https://ufc.com')).resolves.toBe(false);
    });
});
