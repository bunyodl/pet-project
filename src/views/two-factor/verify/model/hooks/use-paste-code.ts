import * as Clipboard from 'expo-clipboard';

import { NO_CODE_ON_CLIPBOARD } from '@/views/two-factor/verify/config/verify-copy';
import { parsePastedCode } from '@/views/two-factor/verify/lib/parse-pasted-code';

import { showToast } from '@/shared/ui/show-toast';

export function usePasteCode(onCode: (code: string) => void) {
    return async () => {
        const code = parsePastedCode(await Clipboard.getStringAsync());
        if (code === null) {
            showToast({ message: NO_CODE_ON_CLIPBOARD, tone: 'loss' });
            return;
        }
        onCode(code);
    };
}
