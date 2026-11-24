export const BACKUP_CODE_COUNT = 10;

const SEED_BACKUP_CODES = [
    '4F7K-2MQX',
    '9TBR-6WZN',
    'H3PD-8YLC',
    'Q2VA-7KEJ',
    'M8NX-4RTF',
    'C6WG-1PDS',
    'Z5HL-9QBM',
    'R1YE-3VKA',
    'T7JC-5NWD',
    'B4XU-8GHP',
];
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const HALF_LENGTH = 4;

function randomHalf(): string {
    let half = '';
    for (let i = 0; i < HALF_LENGTH; i++) {
        half += ALPHABET.charAt(Math.floor(Math.random() * ALPHABET.length));
    }
    return half;
}

export function createSeedBackupCodes(): string[] {
    return [...SEED_BACKUP_CODES];
}

export function createRandomBackupCodes(): string[] {
    return Array.from(
        { length: BACKUP_CODE_COUNT },
        () => `${randomHalf()}-${randomHalf()}`,
    );
}

export function normalizeBackupCode(code: string): string {
    return code.replace(/[^a-z0-9]/gi, '').toUpperCase();
}
