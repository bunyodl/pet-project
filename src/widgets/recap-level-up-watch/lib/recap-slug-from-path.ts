const RECAP_PATH = /^\/recap\/([^/?#]+)$/;

export function recapSlugFromPath(pathname: string): string | null {
    return RECAP_PATH.exec(pathname)?.[1] ?? null;
}
