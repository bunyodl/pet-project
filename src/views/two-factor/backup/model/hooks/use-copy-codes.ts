import * as Clipboard from 'expo-clipboard';

import { showToast } from '@/shared/ui/show-toast';

export function useCopyCodes() {
    return async (codes: string[]) => {
        await Clipboard.setStringAsync(codes.join('\n'));
        showToast({ message: 'Copied' });
    };
}
