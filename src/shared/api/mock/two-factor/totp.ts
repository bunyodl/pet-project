type Sha1State = [number, number, number, number, number];

const SHA1_BLOCK_BYTES = 64;
const SHA1_DIGEST_BYTES = 20;
const SHA1_ROUNDS = 80;
const SHA1_START: Sha1State = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0];
const HMAC_INNER_PAD = 0x36;
const HMAC_OUTER_PAD = 0x5c;
const UINT32_RANGE = 2 ** 32;
const STEP_SECONDS = 30;
const CODE_DIGITS = 6;
const ACCEPTED_STEPS = [-1, 0, 1];

function rotateLeft(value: number, bits: number): number {
    return (value << bits) | (value >>> (32 - bits));
}

function roundTerm(round: number, [b, c, d]: [number, number, number]): number {
    if (round < 20) {
        return ((b & c) | (~b & d)) + 0x5a827999;
    }
    if (round < 40) {
        return (b ^ c ^ d) + 0x6ed9eba1;
    }
    if (round < 60) {
        return ((b & c) | (b & d) | (c & d)) + 0x8f1bbcdc;
    }
    return (b ^ c ^ d) + 0xca62c1d6;
}

function sha1Block(state: Sha1State, input: DataView, offset: number): Sha1State {
    const words = new DataView(new ArrayBuffer(SHA1_ROUNDS * 4));
    for (let i = 0; i < 16; i++) {
        words.setUint32(i * 4, input.getUint32(offset + i * 4));
    }
    for (let i = 16; i < SHA1_ROUNDS; i++) {
        const mixed = [3, 8, 14, 16].reduce(
            (xor, back) => xor ^ words.getUint32((i - back) * 4),
            0,
        );
        words.setUint32(i * 4, rotateLeft(mixed, 1) >>> 0);
    }
    let [a, b, c, d, e] = state;
    for (let round = 0; round < SHA1_ROUNDS; round++) {
        const next =
            (rotateLeft(a, 5) + roundTerm(round, [b, c, d]) + e + words.getUint32(round * 4)) | 0;
        e = d;
        d = c;
        c = rotateLeft(b, 30);
        b = a;
        a = next;
    }
    return [
        (state[0] + a) | 0,
        (state[1] + b) | 0,
        (state[2] + c) | 0,
        (state[3] + d) | 0,
        (state[4] + e) | 0,
    ];
}

function sha1(message: Uint8Array): Uint8Array {
    const blocks = ((message.length + 8) >> 6) + 1;
    const padded = new Uint8Array(blocks * SHA1_BLOCK_BYTES);
    padded.set(message);
    padded.set([0x80], message.length);
    const input = new DataView(padded.buffer);
    const bitLength = message.length * 8;
    input.setUint32(padded.length - 8, Math.floor(bitLength / UINT32_RANGE));
    input.setUint32(padded.length - 4, bitLength >>> 0);

    let state = SHA1_START;
    for (let offset = 0; offset < padded.length; offset += SHA1_BLOCK_BYTES) {
        state = sha1Block(state, input, offset);
    }
    const digest = new DataView(new ArrayBuffer(SHA1_DIGEST_BYTES));
    state.forEach((word, index) => {
        digest.setUint32(index * 4, word >>> 0);
    });
    return new Uint8Array(digest.buffer);
}

function hmacSha1(key: Uint8Array, message: Uint8Array): Uint8Array {
    const blockKey = new Uint8Array(SHA1_BLOCK_BYTES);
    blockKey.set(key.length > SHA1_BLOCK_BYTES ? sha1(key) : key);
    const inner = new Uint8Array(SHA1_BLOCK_BYTES + message.length);
    inner.set(blockKey.map(byte => byte ^ HMAC_INNER_PAD));
    inner.set(message, SHA1_BLOCK_BYTES);
    const outer = new Uint8Array(SHA1_BLOCK_BYTES + SHA1_DIGEST_BYTES);
    outer.set(blockKey.map(byte => byte ^ HMAC_OUTER_PAD));
    outer.set(sha1(inner), SHA1_BLOCK_BYTES);
    return sha1(outer);
}

function hotp(key: Uint8Array, counter: number, digits: number): string {
    const counterBytes = new DataView(new ArrayBuffer(8));
    counterBytes.setUint32(0, Math.floor(counter / UINT32_RANGE));
    counterBytes.setUint32(4, counter >>> 0);
    const hash = new DataView(hmacSha1(key, new Uint8Array(counterBytes.buffer)).buffer);
    const offset = hash.getUint8(SHA1_DIGEST_BYTES - 1) & 0x0f;
    const truncated = hash.getUint32(offset) & 0x7fffffff;
    return String(truncated % 10 ** digits).padStart(digits, '0');
}

export function totpCode(
    key: Uint8Array,
    unixSeconds: number,
    digits: number = CODE_DIGITS,
): string {
    return hotp(key, Math.floor(unixSeconds / STEP_SECONDS), digits);
}

export function isValidTotp(key: Uint8Array, code: string, nowMs: number): boolean {
    if (code.length !== CODE_DIGITS || !/^\d+$/.test(code)) {
        return false;
    }
    const now = Math.floor(nowMs / 1000);
    return ACCEPTED_STEPS.some(step => totpCode(key, now + step * STEP_SECONDS) === code);
}
