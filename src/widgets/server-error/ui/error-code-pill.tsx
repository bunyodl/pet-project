import * as Clipboard from 'expo-clipboard';
import { Copy } from 'lucide-react-native';
import { Pressable } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { showToast } from '@/shared/ui/show-toast';
import { Text } from '@/shared/ui/text';

export function ErrorCodePill({ code }: { code: string }) {
    const copy = async () => {
        await Clipboard.setStringAsync(code);
        showToast({ message: 'Copied', icon: Copy });
    };

    return (
        <Pressable
            role="button"
            aria-label={`Copy ${code}`}
            hitSlop={{ top: 2, bottom: 2 }}
            onPress={() => void copy()}
            className="rounded-pill border-border bg-background mt-3.5 min-h-10 flex-row items-center gap-1.5 border px-3 active:opacity-70"
        >
            <Text className="text-caption text-text-muted">{code}</Text>
            <Icon
                as={Copy}
                strokeWidth={1.8}
                className="text-text-muted size-3.5"
            />
        </Pressable>
    );
}
