import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { Text } from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';

type OrgMarkProps = ComponentProps<typeof View> & {
    initials: string;
    className?: string;
};

function OrgMark({ initials, className, ...props }: OrgMarkProps) {
    return (
        <View
            className={cn(
                'bg-ink greyball-border size-13 shrink-0 items-center justify-center rounded-none',
                className,
            )}
            {...props}
        >
            <Text className="text-on-dark font-display text-[16px] leading-none">
                {initials}
            </Text>
        </View>
    );
}

export type { OrgMarkProps };
export { OrgMark };
