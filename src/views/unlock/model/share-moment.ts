import { Share } from 'react-native';

import { reportError } from '@/shared/lib/error-reporter';

import type { UnlockContent } from '../types/unlock-content.type';

export async function shareMoment({ title, body }: UnlockContent): Promise<void> {
    try {
        await Share.share({ message: `${title}\n${body}` });
    } catch (error) {
        reportError(error);
    }
}
