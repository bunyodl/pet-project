const BASE32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const KEY_LENGTH = 16;

export function createSetupKey(): string {
    let key = '';
    for (let i = 0; i < KEY_LENGTH; i++) {
        key += BASE32.charAt(Math.floor(Math.random() * BASE32.length));
    }
    return key;
}

export function decodeSetupKey(key: string): Uint8Array {
    const bytes: number[] = [];
    let buffer = 0;
    let bits = 0;
    for (const char of key.replace(/[\s=]/g, '').toUpperCase()) {
        const value = BASE32.indexOf(char);
        if (value === -1) {
            throw new Error('The setup key is not base32.');
        }
        buffer = (buffer << 5) | value;
        bits += 5;
        if (bits >= 8) {
            bits -= 8;
            bytes.push((buffer >> bits) & 0xff);
            buffer &= (1 << bits) - 1;
        }
    }
    return Uint8Array.from(bytes);
}

export function formatSetupKey(key: string): string {
    return key.match(/.{1,4}/g)?.join(' ') ?? key;
}

export function buildOtpauthUri(email: string, key: string): string {
    const label = `Greyball:${encodeURIComponent(email)}`;
    return `otpauth://totp/${label}?secret=${key}&issuer=Greyball&digits=6&period=30`;
}
