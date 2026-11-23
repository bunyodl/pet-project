import { WifiOff } from 'lucide-react-native';
import { Pressable } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { showToast } from '@/shared/ui/show-toast';
import { Text } from '@/shared/ui/text';

export const NEEDS_CONNECTION_MESSAGE =
    "Needs a connection. Try again when you're back online.";

type OfflineDisabledButtonProps = {
    label: string;
    className?: string;
};

function OfflineDisabledButton({
    label,
    className,
}: OfflineDisabledButtonProps) {
    return (
        <Pressable
            role="button"
            aria-disabled
            aria-label={label}
            onPress={() =>
                showToast({ message: NEEDS_CONNECTION_MESSAGE, icon: WifiOff })
            }
            className={cn(
                'rounded-pill bg-surface h-11 w-full flex-row items-center justify-center gap-1.5 active:opacity-70',
                className,
            )}
        >
            <Icon as={WifiOff} className="text-text-disabled size-4" />
            <Text className="text-caption text-text-disabled font-semibold">
                {label}
            </Text>
        </Pressable>
    );
}

export type { OfflineDisabledButtonProps };
export { OfflineDisabledButton };
