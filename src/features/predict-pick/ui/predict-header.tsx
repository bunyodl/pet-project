import X from 'lucide-react-native/icons/x';
import { View } from 'react-native';

import { IconButton } from '@/shared/ui/icon-button';
import { Text } from '@/shared/ui/text';

interface PredictHeaderProps {
    tag: string;
    title: string;
    onClose: () => void;
}

export function PredictHeader({ tag, title, onClose }: PredictHeaderProps) {
    return (
        <View className="flex-row items-center gap-3">
            <View className="flex-1 gap-0.5">
                <Text className="text-micro text-text-muted font-semibold tracking-[0.6px] uppercase">
                    {tag}
                </Text>
                <Text role="heading" className="text-section font-semibold">
                    {title}
                </Text>
            </View>
            <IconButton icon={X} label="Close" onPress={onClose} />
        </View>
    );
}
