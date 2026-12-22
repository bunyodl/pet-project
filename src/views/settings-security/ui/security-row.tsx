import { type Href, Link } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { showNeedsConnection } from '@/views/settings-security/lib/show-needs-connection';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type SecurityRowProps = {
    label: string;
    description?: string;
    trailing?: ReactNode;
    href?: Href;
    onPress?: () => void;
    offline?: boolean;
};

export function SecurityRow({
    label,
    description,
    trailing,
    href,
    onPress,
    offline = false,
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
                <Text className="text-body-sm text-text-disabled">Offline</Text>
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
            <Pressable
                role="button"
                onPress={onPress}
                className="active:opacity-70"
            >
                {content}
            </Pressable>
        );
    }
    return content;
}
