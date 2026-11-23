import { type Href, Link } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type ListRowProps = {
    href: Href;
    leading: ReactNode;
    title: string;
    meta: string;
    eyebrow?: string;
    titleBadge?: ReactNode;
    trailing?: ReactNode;
    variant?: 'person' | 'event';
    className?: string;
};

function ListRow({
    href,
    leading,
    title,
    meta,
    eyebrow,
    titleBadge,
    trailing,
    variant = 'person',
    className,
}: ListRowProps) {
    return (
        <View
            className={cn(
                'border-divider flex-row items-center gap-3 border-b py-3',
                className,
            )}
        >
            <Link href={href} asChild>
                <Pressable
                    role="link"
                    className="min-w-0 flex-1 flex-row items-center gap-3 active:opacity-70"
                >
                    {leading}
                    <View className="min-w-0 flex-1 gap-0.5">
                        {eyebrow ? (
                            <Text className="text-micro text-primary-text font-semibold uppercase">
                                {eyebrow}
                            </Text>
                        ) : null}
                        <View className="flex-row items-center gap-1.5">
                            <Text
                                numberOfLines={1}
                                className={cn(
                                    'text-ink shrink font-semibold',
                                    variant === 'event'
                                        ? 'text-body-lg font-bold'
                                        : 'text-body',
                                )}
                            >
                                {title}
                            </Text>
                            {titleBadge}
                        </View>
                        <Text
                            numberOfLines={1}
                            className="text-caption text-text-muted"
                        >
                            {meta}
                        </Text>
                    </View>
                </Pressable>
            </Link>
            {trailing}
        </View>
    );
}

export type { ListRowProps };
export { ListRow };
