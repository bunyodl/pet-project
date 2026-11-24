import { ChevronRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

type InfoRowProps = {
    label: string;
    description?: string;
    value?: string;
    chevron?: boolean;
    offline?: boolean;
    onPress?: () => void;
};

export function InfoRow({
    label,
    description,
    value,
    chevron = false,
    offline = false,
    onPress,
}: InfoRowProps) {
    const pressable = onPress !== undefined;
    const content = (
        <View className="min-h-16 flex-row items-center gap-3 px-4 py-2.5">
            <View className="flex-1 gap-0.5">
                <Text
                    className={cn(
                        'text-body-lg leading-5',
                        offline && 'text-text-disabled',
                    )}
                >
                    {label}
                </Text>
                {description ? (
                    <Text
                        className={cn(
                            'text-caption text-text-muted leading-4',
                            offline && 'text-text-disabled',
                        )}
                    >
                        {description}
                    </Text>
                ) : null}
            </View>
            <View className="flex-row items-center gap-1">
                <Text
                    className={cn(
                        'text-body-sm text-text-muted',
                        offline && 'text-text-disabled',
                    )}
                >
                    {offline ? 'Offline' : value}
                </Text>
                {chevron && !offline ? (
                    <Icon
                        as={ChevronRight}
                        className="text-text-muted size-4"
                    />
                ) : null}
            </View>
        </View>
    );

    if (!pressable) return content;
    return (
        <Pressable
            role="button"
            aria-disabled={offline}
            onPress={onPress}
            className="active:opacity-70"
        >
            {content}
        </Pressable>
    );
}
