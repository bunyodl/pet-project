import * as Clipboard from 'expo-clipboard';
import Copy from 'lucide-react-native/icons/copy';

import { Icon } from '@/shared/ui/icon';
import { Pill } from '@/shared/ui/pill';
import { showToast } from '@/shared/ui/show-toast';

export function ErrorCodePill({ code }: { code: string }) {
    const copy = async () => {
        await Clipboard.setStringAsync(code);
        showToast({ message: 'Copied', icon: Copy });
    };

    return (
        <Pill
            variant="off"
            size="lg"
            aria-label={`Copy ${code}`}
            onPress={() => void copy()}
            className="bg-background mt-3.5 px-3"
            textClassName="text-text-muted font-normal"
        >
            {code}
            <Icon as={Copy} strokeWidth={1.8} className="text-text-muted size-3.5" />
        </Pill>
    );
}
