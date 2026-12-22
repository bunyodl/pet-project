import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type OrgMarkProps = ComponentProps<typeof View> & {
    initials: string;
    textClassName?: string;
    className?: string;
};

function OrgMark({
    initials,
    textClassName,
    className,
    ...props
}: OrgMarkProps) {
    return (
        <View
            className={cn(
                'bg-ink greyball-border size-13 shrink-0 items-center justify-center rounded-none',
                className,
            )}
            {...props}
        >
            <Text
                className={cn(
                    'text-on-dark font-display text-[16px] leading-none',
                    textClassName,
                )}
            >
                {initials}
            </Text>
        </View>
    );
}

export type { OrgMarkProps };
export { OrgMark };
