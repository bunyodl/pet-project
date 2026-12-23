import * as DialogPrimitive from '@rn-primitives/dialog';
import X from 'lucide-react-native/icons/x';
import { View } from 'react-native';

import { IconButton } from '@/shared/ui/icon-button';
import { Text } from '@/shared/ui/text';

interface BottomSheetHeaderProps {
    title?: string;
    subtitle?: string;
    showClose?: boolean;
}

function BottomSheetHeader({ title, subtitle, showClose }: BottomSheetHeaderProps) {
    if (title === undefined && !showClose) {
        return null;
    }
    return (
        <View className="flex-row items-start gap-3">
            <View className="flex-1 gap-0.5">
                {title === undefined ? null : (
                    <Text role="heading" className="text-section font-semibold">
                        {title}
                    </Text>
                )}
                {subtitle === undefined ? null : (
                    <Text className="text-body-sm text-text-muted">{subtitle}</Text>
                )}
            </View>
            {showClose ? (
                <DialogPrimitive.Close asChild>
                    <IconButton icon={X} label="Close" />
                </DialogPrimitive.Close>
            ) : null}
        </View>
    );
}

export { BottomSheetHeader };
