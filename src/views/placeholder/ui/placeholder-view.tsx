import type { ReactNode } from 'react';
import { View } from 'react-native';

import { ScreenEnter } from '@/shared/ui/screen-enter';
import { TypographyH1, TypographyP } from '@/shared/ui/typography';

type PlaceholderViewProps = {
    title: string;
    params?: Record<string, string | undefined>;
    children?: ReactNode;
};

/** Stand-in for a screen whose own task has not landed yet. */
export function PlaceholderView({
    title,
    params,
    children,
}: PlaceholderViewProps) {
    return (
        <ScreenEnter>
            <View className="flex-1 items-center justify-center gap-4 px-6">
                <TypographyH1 className="text-center">{title}</TypographyH1>
                {Object.entries(params ?? {}).map(([key, value]) => (
                    <TypographyP
                        key={key}
                    >{`${key}: ${value ?? ''}`}</TypographyP>
                ))}
                {children}
            </View>
        </ScreenEnter>
    );
}
