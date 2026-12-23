import { APP_LINK_TABLE, APP_SCHEMES, type AppLinkRow } from './app-link-table';

const HOME = '/';
const NOT_FOUND = '/page-not-found';
const DOT_SEGMENTS = ['.', '..'];
const SCHEME_PREFIX = /^([a-z][a-z0-9+.-]*):(.*)$/is;
const SPACE_OR_BACKSLASH = /[\s\\]/;
const FIRST_PRINTABLE_CODE = 0x20;
const DELETE_CODE = 0x7f;
const SAFE_SEGMENT = /^[A-Za-z0-9_-][A-Za-z0-9._~-]*$/;
const PARAM_SEGMENT = /^\[[A-Za-z]+\]$/;

function hasUnsafeCharacter(path: string): boolean {
    return (
        SPACE_OR_BACKSLASH.test(path) ||
        [...path].some(character => {
            const code = character.charCodeAt(0);
            return code < FIRST_PRINTABLE_CODE || code === DELETE_CODE;
        })
    );
}

function withoutAppScheme(link: string): string | null {
    const match = SCHEME_PREFIX.exec(link);
    if (!match) {
        return link;
    }
    const [, scheme = '', rest = ''] = match;
    if (!APP_SCHEMES.includes(scheme.toLowerCase())) {
        return null;
    }
    const path = rest.startsWith('//') ? rest.slice(2) : rest;
    return path.startsWith('/') ? path : `/${path}`;
}

function toSegments(pathname: string): string[] {
    const trimmed = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
    return trimmed === '' ? [] : trimmed.slice(1).split('/');
}

function matches(row: AppLinkRow, segments: string[]): boolean {
    const pattern = toSegments(row.path);
    return (
        pattern.length === segments.length &&
        pattern.every((part, index) => {
            const segment = segments[index] ?? '';
            return PARAM_SEGMENT.test(part) ? SAFE_SEGMENT.test(segment) : part === segment;
        })
    );
}

function keptQuery(query: string, keys: readonly string[]): string {
    const params = new URLSearchParams(query);
    const kept = new URLSearchParams();
    for (const key of keys) {
        const value = params.get(key);
        if (value) {
            kept.set(key, value);
        }
    }
    return kept.toString();
}

export function resolveAppLink(link: string): string {
    const path = withoutAppScheme(link);
    if (
        path === null ||
        hasUnsafeCharacter(path) ||
        !path.startsWith('/') ||
        path.startsWith('//')
    ) {
        return HOME;
    }
    const [beforeHash = ''] = path.split('#');
    const queryStart = beforeHash.indexOf('?');
    const pathname = queryStart === -1 ? beforeHash : beforeHash.slice(0, queryStart);
    const query = queryStart === -1 ? '' : beforeHash.slice(queryStart + 1);
    const segments = toSegments(pathname);
    if (segments.some(segment => DOT_SEGMENTS.includes(segment))) {
        return HOME;
    }
    const row = APP_LINK_TABLE.find(candidate => matches(candidate, segments));
    if (!row) {
        return NOT_FOUND;
    }
    const route = `/${segments.join('/')}`;
    const kept = keptQuery(query, row.queryKeys);
    return kept ? `${route}?${kept}` : route;
}
