import { AccessibilityInfo } from 'react-native';

import { ANNOUNCE_REPEAT_MS } from '@/shared/config/accessibility';

let last = { message: '', at: Number.NEGATIVE_INFINITY };

export function announce(message: string) {
    const now = Date.now();
    if (message === last.message && now - last.at < ANNOUNCE_REPEAT_MS) {
        return;
    }
    last = { message, at: now };
    AccessibilityInfo.announceForAccessibility(message);
}
