import { isDevRoutesEnabled } from '@/shared/lib/dev-routes';

let active = false;

export function markPreviewSession(): void {
    if (isDevRoutesEnabled()) {
        active = true;
    }
}

export function isPreviewSession(): boolean {
    return active;
}
