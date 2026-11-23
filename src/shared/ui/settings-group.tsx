import { type Href, Link } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Children, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

type SettingsGroupProps = {
    title: string;
    children: ReactNode;
    className?: string;
};

function SettingsGroup({ title, children, className }: SettingsGroupProps) {
    return (
        <View className={cn('gap-2', className)}>
            <Text
                role="heading"
                className="text-label-caps text-text-muted ml-1 font-semibold uppercase"
            >
                {title}
            </Text>
            <View className="bg-background border-divider overflow-hidden rounded-xl border">
                {Children.map(children, (row, index) => (
                    <View
                        className={cn(index > 0 && 'border-divider border-t')}
                    >
                        {row}
                    </View>
                ))}
            </View>
        </View>
    );
}

type SettingsRowProps = {
    label: string;
    value?: string;
    trailing?: ReactNode;
    href?: Href;
    onPress?: () => void;
    offline?: boolean;
};

function SettingsRow({
    label,
    value,
    trailing,
    href,
    onPress,
    offline = false,
}: SettingsRowProps) {
    const pressable = offline || href !== undefined || onPress !== undefined;
    const content = (
        <View className="min-h-14 flex-row items-center gap-3 px-4 py-2.5">
            <Text
                className={cn(
                    'text-body-lg flex-1',
                    offline ? 'text-text-disabled' : 'text-ink',
                )}
            >
                {label}
            </Text>
            {offline ? (
                <Text className="text-body-sm text-text-disabled">Offline</Text>
            ) : (
                (trailing ?? (
                    <View className="flex-row items-center gap-1">
                        {value ? (
                            <Text className="text-body-sm text-text-muted">
                                {value}
                            </Text>
                        ) : null}
                        {pressable ? (
                            <Icon
                                as={ChevronRight}
                                className="text-text-muted size-4"
                            />
                        ) : null}
                    </View>
                ))
            )}
        </View>
    );

    if (href !== undefined && !offline) {
        return (
            <Link href={href} asChild>
                <Pressable role="link" className="active:opacity-70">
                    {content}
                </Pressable>
            </Link>
        );
    }
    if (pressable) {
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
    return content;
}

type SettingsStatusProps = {
    tone: 'action' | 'on';
    label: string;
};

function SettingsStatus({ tone, label }: SettingsStatusProps) {
    return (
        <View
            className={cn(
                'h-7.5 items-center justify-center rounded-full px-3.5',
                tone === 'action' ? 'bg-primary' : 'bg-win-bg',
            )}
        >
            <Text
                className={cn(
                    'text-caption font-semibold',
                    tone === 'action' ? 'text-on-dark' : 'text-win',
                )}
            >
                {label}
            </Text>
        </View>
    );
}

export type { SettingsGroupProps, SettingsRowProps, SettingsStatusProps };
export { SettingsGroup, SettingsRow, SettingsStatus };
