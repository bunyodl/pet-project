import { Text } from '@/shared/ui/text';

import { WrappedEntrance } from './wrapped-entrance';

export function WrappedSlideLabel({ children }: { children: string }) {
    return (
        <WrappedEntrance kind="rise" delay={0}>
            <Text className="text-body text-on-dark-muted font-bold tracking-[1.2px] uppercase">
                {children}
            </Text>
        </WrappedEntrance>
    );
}
