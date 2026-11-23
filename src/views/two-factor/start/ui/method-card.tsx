import { ChevronRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import type { Method } from '@/views/two-factor/start/config/methods';
import { EasiestTag } from '@/views/two-factor/start/ui/easiest-tag';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

type MethodCardProps = {
    method: Method;
    onPress: () => void;
};

export function MethodCard({ method, onPress }: MethodCardProps) {
    const { title, description, icon, recommended } = method;

    return (
        <Pressable
            role="button"
            onPress={onPress}
            className={cn(
                'border-border flex-row items-center gap-3.5 rounded-xl border p-4 active:opacity-70',
                recommended &&
                    'border-primary bg-primary-wash border-2 p-[15px]',
            )}
        >
            <View
                aria-hidden
                className={cn(
                    'bg-surface size-11 items-center justify-center rounded-md',
                    recommended && 'bg-primary-tint',
                )}
            >
                <Icon
                    as={icon}
                    className={cn(
                        'text-ink size-[22px]',
                        recommended && 'text-primary',
                    )}
                />
            </View>
            <View className="flex-1 gap-[3px]">
                <View className="flex-row items-center gap-1.5">
                    <Text className="text-body-lg shrink font-semibold">
                        {title}
                    </Text>
                    {recommended ? <EasiestTag /> : null}
                </View>
                <Text className="text-caption text-text-muted leading-[1.4]">
                    {description}
                </Text>
            </View>
            <Icon as={ChevronRight} className="text-text-muted size-[18px]" />
        </Pressable>
    );
}
