import { type ReactNode, useState } from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { ShowMoreLessButton } from '@/shared/ui/show-more-less-button';

type ExpandableListProps = {
    children: ReactNode[];
    initialVisibleCount: number;
    className?: string;
};

function ExpandableList({
    children,
    initialVisibleCount,
    className,
}: ExpandableListProps) {
    const [showAll, setShowAll] = useState(false);
    const hasMoreItems = children.length > initialVisibleCount;
    const collapsed = !showAll && hasMoreItems;
    const items = collapsed ? children.slice(0, initialVisibleCount) : children;

    return (
        <View>
            <View className={cn('flex-col gap-2', className)}>
                {items.map((child, index) => (
                    <View
                        // biome-ignore lint/suspicious/noArrayIndexKey: static lists, keyed by index as on web
                        key={index}
                        className={cn(
                            collapsed &&
                                index === initialVisibleCount - 1 &&
                                'opacity-40',
                        )}
                    >
                        {child}
                    </View>
                ))}
            </View>
            {hasMoreItems && (
                <ShowMoreLessButton
                    isExpanded={showAll}
                    onToggle={() => setShowAll(previous => !previous)}
                    className="-mt-4"
                />
            )}
        </View>
    );
}

export { ExpandableList };
