import { View } from 'react-native';

import { useSafeTopHeight } from '@/shared/ui/safe-top';
import { Text } from '@/shared/ui/text';

export function PickBackdrop({ title }: { title: string }) {
    return (
        <View
            aria-hidden
            className="bg-navy h-[260px] px-4"
            style={{ paddingTop: useSafeTopHeight() }}
        >
            <Text className="font-display text-on-dark/20 text-[40px] leading-none uppercase">
                {title}
            </Text>
        </View>
    );
}
