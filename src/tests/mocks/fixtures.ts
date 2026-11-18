// tsconfig limits global types to jest; reading fixtures needs Node's.
/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

const fixturesDir = path.join(__dirname, '..', 'fixtures');
const segment = /^[\w.-]+$/;

function fixturePath(id: string): string | undefined {
    const parts = id.split('/');
    const valid =
        parts.length === 3 &&
        parts.every(part => segment.test(part) && !/^\.+$/.test(part));
    return valid ? `${path.join(fixturesDir, ...parts)}.json` : undefined;
}

function subfolders(dir: string): string[] {
    return fs
        .readdirSync(dir, { withFileTypes: true })
        .filter(entry => entry.isDirectory())
        .map(entry => entry.name);
}

/** Every id `<entity>/<operation>/<case>` under `src/tests/fixtures`. */
export function listFixtures(): string[] {
    const ids: string[] = [];
    for (const entity of subfolders(fixturesDir)) {
        const entityDir = path.join(fixturesDir, entity);
        for (const operation of subfolders(entityDir)) {
            const files = fs.readdirSync(path.join(entityDir, operation));
            for (const file of files) {
                if (file.endsWith('.json')) {
                    ids.push(`${entity}/${operation}/${file.slice(0, -5)}`);
                }
            }
        }
    }
    return ids.sort();
}

/** A recorded response body, parsed fresh on every call. */
export function fixture<T = unknown>(id: string): T {
    const file = fixturePath(id);
    if (file === undefined || !fs.existsSync(file)) {
        const operation = id.split('/').slice(0, 2).join('/');
        const known = listFixtures().filter(other =>
            other.startsWith(`${operation}/`),
        );
        throw new Error(
            `Unknown fixture "${id}". Fixtures of ${operation}: ` +
                (known.length > 0 ? known.join(', ') : 'none'),
        );
    }
    return JSON.parse(fs.readFileSync(file, 'utf8')) as T;
}

export interface Envelope<T = unknown> {
    code: number;
    message: string;
    data: T;
    timestamp: number;
}

export function isEnvelope(body: unknown): body is Envelope {
    if (typeof body !== 'object' || body === null) {
        return false;
    }
    const record = body as Record<string, unknown>;
    return (
        typeof record.code === 'number' &&
        typeof record.message === 'string' &&
        'data' in record &&
        typeof record.timestamp === 'number'
    );
}

export function isErrorFixture(id: string): boolean {
    if (id.split('/').pop()?.startsWith('error-')) {
        return true;
    }
    const body = fixture(id);
    return isEnvelope(body) && body.code >= 400;
}
