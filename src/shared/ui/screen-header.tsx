import { ChevronLeft } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';

const SAFE_TOP = 56;

type ScreenHeaderProps = {
    onBack: () => void;
    backLabel?: string;
    title?: string;
    step?: string;
    className?: string;
};

function BackLink({ label, onBack }: { label: string; onBack: () => void }) {
    return (
        <Pressable
            role="button"
            aria-label={`Back to ${label}`}
            hitSlop={8}
            onPress={onBack}
            className="min-h-11 flex-row items-center gap-1 active:opacity-70"
        >
            <Icon as={ChevronLeft} className="text-primary size-5" />
            <Text className="text-body text-primary font-medium">{label}</Text>
        </Pressable>
    );
}

function BackIcon({ onBack }: { onBack: () => void }) {
    return (
        <Button
            variant="outline"
            shape="pill"
            size="icon-lg"
            aria-label="Back"
            className="size-11 shadow-none"
            onPress={onBack}
        >
            <Icon as={ChevronLeft} className="size-5" strokeWidth={2} />
        </Button>
    );
}

function ScreenHeader({
    onBack,
    backLabel,
    title,
    step,
    className,
}: ScreenHeaderProps) {
    const insets = useSafeAreaInsets();

    return (
        <View
            className={cn(
                'flex-row items-center justify-between gap-3',
                className,
            )}
            style={{ paddingTop: Math.max(insets.top, SAFE_TOP) }}
        >
            {title === undefined ? (
                <BackLink label={backLabel ?? 'Back'} onBack={onBack} />
            ) : (
                <>
                    <BackIcon onBack={onBack} />
                    <Text
                        role="heading"
                        aria-level={1}
                        className="text-page-title flex-1 font-semibold"
                    >
                        {title}
                    </Text>
                </>
            )}
            {step === undefined ? null : (
                <Text className="text-caption text-text-muted font-semibold">
                    {step}
                </Text>
            )}
        </View>
    );
}

export type { ScreenHeaderProps };
export { ScreenHeader };
