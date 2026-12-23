import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';

const MAILTO_PREFIX = /^mailto:/i;
const AUTHENTICATOR_URI = /^otpauth:\/\/totp\/\S+$/;
const SINGLE_ADDRESS = /^[^\s@?,]+@[^\s@?,]+\.[^\s@?,]+$/;
const HAS_SCHEME = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;
const MAIL_APP_URLS = new Set(['message://', 'mailto:']);

function toAbsoluteUrl(trimmed: string): string {
    if (HAS_SCHEME.test(trimmed)) {
        return trimmed.startsWith('http://') ? trimmed.replace('http://', 'https://') : trimmed;
    }
    return trimmed.startsWith('//') ? `https:${trimmed}` : `https://${trimmed}`;
}

export function getOpenableUrl(value: string | null | undefined): string | null {
    const trimmed = value?.trim();
    if (!trimmed) {
        return null;
    }

    if (MAILTO_PREFIX.test(trimmed)) {
        const address = trimmed.replace(MAILTO_PREFIX, '');
        return SINGLE_ADDRESS.test(address) ? `mailto:${address}` : null;
    }

    if (AUTHENTICATOR_URI.test(trimmed)) {
        return trimmed;
    }

    try {
        const url = new URL(toAbsoluteUrl(trimmed));
        const isWeb = url.protocol === 'http:' || url.protocol === 'https:';
        return isWeb && url.hostname.includes('.') ? url.href : null;
    } catch {
        return null;
    }
}

function toOpenUrl(value: string | null | undefined): string | null {
    const trimmed = value?.trim() ?? '';
    return MAIL_APP_URLS.has(trimmed) ? trimmed : getOpenableUrl(trimmed);
}

/** Opens a web link in the in-app browser; mailto:, message:// and otpauth://totp/ in their own apps. */
export async function openLink(value: string | null | undefined): Promise<boolean> {
    const url = toOpenUrl(value);
    if (!url) {
        return false;
    }

    try {
        if (url.startsWith('mailto:') || MAIL_APP_URLS.has(url) || AUTHENTICATOR_URI.test(url)) {
            await Linking.openURL(url);
        } else {
            await WebBrowser.openBrowserAsync(url);
        }
        return true;
    } catch {
        return false;
    }
}
