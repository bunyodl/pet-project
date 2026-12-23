import { onlineManager } from '@tanstack/react-query';

import { sendFollowChanges } from '@/shared/api/mock/follow/get-follow';
import { reportError } from '@/shared/lib/error-reporter';
import { showToast } from '@/shared/ui/show-toast';

import { pendingChanges, settle } from '../lib/settle-pending';
import type { FollowState } from '../types/follow-state';
import { readFollowState, writeFollowState } from './follow-storage';

function syncedMessage(count: number): string {
    return `Back online · ${count} ${count === 1 ? 'change' : 'changes'} synced`;
}

export async function loadFollowState(userId: string): Promise<FollowState> {
    const state = await readFollowState(userId);
    if (!onlineManager.isOnline() || state.pending.length === 0) {
        return state;
    }

    const sent = pendingChanges(state);
    try {
        await sendFollowChanges(sent);
    } catch (error) {
        reportError(error);
        return state;
    }
    const { state: settled, count } = settle(await readFollowState(userId), sent);
    await writeFollowState(userId, settled);
    if (count > 0) {
        showToast({ message: syncedMessage(count) });
    }
    return settled;
}
