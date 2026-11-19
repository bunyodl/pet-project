import { isDevRoutesEnabled } from '@/shared/lib/dev-routes';

let active = false;

/**
 * Marks the dev preview's fake signed-in user (no cookie behind it), so the
 * start-up cleanup leaves it. Does nothing unless the dev-routes gate is on:
 * a real session never gets the mark.
 */
export function markPreviewSession(): void {
    if (isDevRoutesEnabled()) active = true;
}

export function isPreviewSession(): boolean {
    return active;
}
