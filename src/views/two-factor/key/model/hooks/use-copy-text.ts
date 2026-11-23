import * as Clipboard from 'expo-clipboard';

import { showToast } from '@/shared/ui/show-toast';

export function useCopyText() {
    return async (value: string) => {
        await Clipboard.setStringAsync(value);
        showToast({ message: 'Copied' });
    };
}
