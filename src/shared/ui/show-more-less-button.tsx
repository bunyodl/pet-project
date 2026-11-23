import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Button } from '@/shared/ui/button';

type ShowMoreLessButtonProps = {
    isExpanded: boolean;
    onToggle: () => void;
    showMoreLabel?: string;
    showLessLabel?: string;
    className?: string;
};

function ShowMoreLessButton({
    isExpanded,
    onToggle,
    showMoreLabel = 'Show more',
    showLessLabel = 'Show less',
    className,
}: ShowMoreLessButtonProps) {
    return (
        <View className={cn('flex-row justify-center', className)}>
            <Button
                variant="outline"
                shape="pill"
                onPress={onToggle}
                aria-expanded={isExpanded}
                className="bg-background z-20 h-10 px-6 shadow-[0px_1px_2px_0px_var(--shadow-soft)]"
                textClassName="text-sm leading-[1.6] font-semibold"
            >
                {isExpanded ? showLessLabel : showMoreLabel}
            </Button>
        </View>
    );
}

export { ShowMoreLessButton };
