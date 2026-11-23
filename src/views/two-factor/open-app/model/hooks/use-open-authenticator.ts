import { useState } from 'react';

import { openLink } from '@/shared/lib/open-link';

export function useOpenAuthenticator(otpauthUri: string) {
    const [missing, setMissing] = useState(false);

    return {
        missing,
        open: async () => setMissing(!(await openLink(otpauthUri))),
    };
}
