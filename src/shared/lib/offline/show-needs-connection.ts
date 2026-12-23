import { WifiOff } from 'lucide-react-native';

import { NEEDS_CONNECTION_MESSAGE } from '@/shared/ui/offline-disabled-button';
import { showToast } from '@/shared/ui/show-toast';

export function showNeedsConnection(): void {
    showToast({ message: NEEDS_CONNECTION_MESSAGE, icon: WifiOff });
}
