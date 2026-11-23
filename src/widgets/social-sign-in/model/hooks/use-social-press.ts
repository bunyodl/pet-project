import { useState } from 'react';

import { requireOnline } from '@/shared/lib/offline/require-online';

import type { SocialProvider } from '../../config/providers';

type Handlers = Partial<Record<SocialProvider, () => unknown>>;

export function useSocialPress(handlers: Handlers) {
    const [pending, setPending] = useState<SocialProvider | null>(null);

    async function press(provider: SocialProvider) {
        if (pending || !requireOnline()) {
            return;
        }
        setPending(provider);
        try {
            await handlers[provider]?.();
        } finally {
            setPending(null);
        }
    }

    return { pending, press };
}
