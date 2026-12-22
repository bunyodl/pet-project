import { X } from 'lucide-react-native';
import { View } from 'react-native';

import { IconButton } from '@/shared/ui/icon-button';
import { useSafeTopHeight } from '@/shared/ui/safe-top';
import { Text } from '@/shared/ui/text';

export function RecapTopBar({ onClose }: { onClose: () => void }) {
    return (
        <View
            className="bg-navy flex-row items-center justify-between rounded-br-[32px] px-5 pb-6"
            style={{ paddingTop: useSafeTopHeight() }}
        >
            <Text className="text-label-caps text-on-dark-muted font-semibold tracking-[1px] uppercase">
                Fight-Night Recap
            </Text>
            <IconButton
                icon={X}
                label="Close"
                variant="dark"
                onPress={onClose}
            />
        </View>
    );
}
