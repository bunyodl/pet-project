const HOME = '/';
const DOT_SEGMENTS = ['.', '..'];
const SPACE_OR_BACKSLASH = /[\s\\]/;
const FIRST_PRINTABLE_CODE = 0x20;
const DELETE_CODE = 0x7f;

function hasUnsafeCharacter(path: string): boolean {
    return (
        SPACE_OR_BACKSLASH.test(path) ||
        [...path].some(character => {
            const code = character.charCodeAt(0);
            return code < FIRST_PRINTABLE_CODE || code === DELETE_CODE;
        })
    );
}

function hasDotSegment(path: string): boolean {
    const [pathname = ''] = path.split(/[?#]/);
    return pathname.split('/').some(segment => DOT_SEGMENTS.includes(segment));
}

export function isUnsafeInAppPath(path: string): boolean {
    return (
        !path.startsWith('/') ||
        path.startsWith('//') ||
        hasUnsafeCharacter(path) ||
        hasDotSegment(path)
    );
}

export function getSafeRedirectPath(redirectParam: string | null): string {
    if (redirectParam === null || isUnsafeInAppPath(redirectParam)) {
        return HOME;
    }

    return redirectParam;
}
