import { queryCacheStorage } from '@/shared/lib/offline/storage';

const KEY_PREFIX = 'greyball.wrapped-invite-dismissed.';
const DISMISSED = '1';

export async function readInviteDismissed(scope: string): Promise<boolean> {
    return (await queryCacheStorage.getItem(KEY_PREFIX + scope)) === DISMISSED;
}

export function writeInviteDismissed(scope: string): Promise<void> {
    return queryCacheStorage.setItem(KEY_PREFIX + scope, DISMISSED);
}
