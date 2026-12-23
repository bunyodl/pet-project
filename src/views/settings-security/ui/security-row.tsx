import { type Href, Link } from 'expo-router';
import WifiOff from 'lucide-react-native/icons/wifi-off';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { showNeedsConnection } from '@/shared/lib/offline/show-needs-connection';
import { Icon } from '@/shared/ui/icon';
import type { FocusTarget } from '@/shared/ui/overlay-layer';
import { Text } from '@/shared/ui/text';

interface SecurityRowProps {
    label: string;
    description?: string;
    trailing?: ReactNode;
    href?: Href;
    onPress?: () => void;
    offline?: boolean;
    ref?: FocusTarget;
}

export function SecurityRow({
    label,
    description,
    trailing,
    href,
    onPress,
    offline = false,
    ref,
}: SecurityRowProps) {
    const content = (
        <View className="min-h-16 flex-row items-center gap-3 px-4 py-2.5">
            <View className="flex-1 gap-0.5">
                <Text
                    className={cn(
                        'text-body-lg leading-5',
                        offline ? 'text-text-disabled' : 'text-ink',
                    )}
                >
                    {label}
                </Text>
                {description ? (
                    <Text
                        className={cn(
                            'text-caption leading-4',
                            offline ? 'text-text-disabled' : 'text-text-muted',
                        )}
                    >
                        {description}
                    </Text>
                ) : null}
            </View>
            {offline ? (
                <View className="flex-row items-center gap-1">
                    <Icon as={WifiOff} className="text-text-muted size-3.5" />
                    <Text className="text-caption text-text-muted">Offline</Text>
                </View>
            ) : (
                trailing
            )}
        </View>
    );

    if (offline) {
        return (
            <Pressable
                role="button"
                aria-disabled
                onPress={showNeedsConnection}
                className="active:opacity-70"
            >
                {content}
            </Pressable>
        );
    }
    if (href !== undefined) {
        return (
            <Link href={href} asChild>
                <Pressable role="link" className="active:opacity-70">
                    {content}
                </Pressable>
            </Link>
        );
    }
    if (onPress) {
        return (
            <Pressable ref={ref} role="button" onPress={onPress} className="active:opacity-70">
                {content}
            </Pressable>
        );
    }
    return content;
}
