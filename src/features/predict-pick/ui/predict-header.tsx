import { X } from 'lucide-react-native';
import { View } from 'react-native';

import { IconButton } from '@/shared/ui/icon-button';
import { Tag } from '@/shared/ui/tag';
import { Text } from '@/shared/ui/text';

type PredictHeaderProps = {
    tag: string;
    title: string;
    onClose: () => void;
};

export function PredictHeader({ tag, title, onClose }: PredictHeaderProps) {
    return (
        <View className="flex-row items-start gap-3">
            <View className="flex-1 items-start gap-1.5">
                {tag ? <Tag label={tag} /> : null}
                <Text role="heading" className="text-section font-semibold">
                    {title}
                </Text>
            </View>
            <IconButton icon={X} label="Close" onPress={onClose} />
        </View>
    );
}
