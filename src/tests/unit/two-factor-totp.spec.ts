import { decodeSetupKey } from '@/shared/api/mock/two-factor/setup-key';
import { isValidTotp, totpCode } from '@/shared/api/mock/two-factor/totp';

const RFC_6238_ASCII_SEED = '12345678901234567890';
const RFC_6238_SHA1_VECTORS: [number, string][] = [
    [59, '94287082'],
    [1111111109, '07081804'],
    [1111111111, '14050471'],
    [1234567890, '89005924'],
    [2000000000, '69279037'],
    [20000000000, '65353130'],
];

describe('two-factor mock TOTP', () => {
    const key = new TextEncoder().encode(RFC_6238_ASCII_SEED);

    it('decodes a base32 setup key', () => {
        expect(String.fromCharCode(...decodeSetupKey('GEZDGNBV'))).toBe('12345');
    });

    it.each(RFC_6238_SHA1_VECTORS)('matches RFC 6238 at T=%i', (time, code) => {
        expect(totpCode(key, time, 8)).toBe(code);
        expect(totpCode(key, time)).toBe(code.slice(-6));
    });

    it('accepts the code one 30 s step either side and nothing further', () => {
        const nowMs = 1111111111 * 1000;
        const at = (seconds: number) => totpCode(key, 1111111111 + seconds);

        expect(isValidTotp(key, at(0), nowMs)).toBe(true);
        expect(isValidTotp(key, at(-30), nowMs)).toBe(true);
        expect(isValidTotp(key, at(30), nowMs)).toBe(true);
        expect(isValidTotp(key, at(-90), nowMs)).toBe(false);
        expect(isValidTotp(key, at(90), nowMs)).toBe(false);
        expect(isValidTotp(key, '12345', nowMs)).toBe(false);
    });
});
