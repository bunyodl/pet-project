import { PART_BY_QUERY_ROOT, SESSION_QUERY_HASH } from '../config/offline-data-parts';
import type { OfflineDataSize } from '../types/offline-data-size.type';

const ONE_BYTE_BELOW = 0x80;
const TWO_BYTES_BELOW = 0x800;
const HIGH_SURROGATE_FROM = 0xd800;
const HIGH_SURROGATE_BELOW = 0xdc00;

type StoredQuery = Record<string, unknown>;

function utf8ByteLength(text: string): number {
    let bytes = 0;
    for (let index = 0; index < text.length; index += 1) {
        const code = text.charCodeAt(index);
        if (code < ONE_BYTE_BELOW) {
            bytes += 1;
        } else if (code < TWO_BYTES_BELOW) {
            bytes += 2;
        } else if (code >= HIGH_SURROGATE_FROM && code < HIGH_SURROGATE_BELOW) {
            bytes += 4;
            index += 1;
        } else {
            bytes += 3;
        }
    }
    return bytes;
}

function isObject(value: unknown): value is StoredQuery {
    return typeof value === 'object' && value !== null;
}

function storedQueries(raw: string): StoredQuery[] {
    try {
        const parsed: unknown = JSON.parse(raw);
        const clientState = isObject(parsed) ? parsed.clientState : undefined;
        const queries = isObject(clientState) ? clientState.queries : undefined;
        return Array.isArray(queries) ? queries.filter(isObject) : [];
    } catch {
        return [];
    }
}

function partOf(query: StoredQuery) {
    const root = Array.isArray(query.queryKey) ? query.queryKey[0] : undefined;
    return (typeof root === 'string' && PART_BY_QUERY_ROOT[root]) || 'other';
}

export function measureOfflineData(raw: string | null): OfflineDataSize {
    const size: OfflineDataSize = {
        totalBytes: 0,
        partBytes: { events: 0, fighters: 0, images: 0, other: 0 },
    };
    if (raw === null) {
        return size;
    }
    for (const query of storedQueries(raw)) {
        if (query.queryHash === SESSION_QUERY_HASH) {
            continue;
        }
        const bytes = utf8ByteLength(JSON.stringify(query));
        size.partBytes[partOf(query)] += bytes;
        size.totalBytes += bytes;
    }
    return size;
}
