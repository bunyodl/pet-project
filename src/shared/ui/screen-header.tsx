import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { IconButton } from '@/shared/ui/icon-button';
import { PinnedBack } from '@/shared/ui/pinned-back';
import { useSafeTopHeight } from '@/shared/ui/safe-top';
import { Text } from '@/shared/ui/text';

interface ScreenHeaderProps {
    onBack: () => void;
    backLabel?: string;
    title?: string;
    step?: string;
    className?: string;
}

interface BackLinkProps {
    label: string;
    onBack: () => void;
    chip?: boolean;
}

function BackLink({ label, onBack, chip = false }: BackLinkProps) {
    return (
        <Pressable
            role="button"
            aria-label={label === 'Back' ? label : `Back to ${label}`}
            hitSlop={8}
            onPress={onBack}
            className={cn(
                'min-h-11 flex-row items-center gap-1 active:opacity-70',
                chip && 'bg-background shadow-card rounded-pill -ml-2 min-h-9 pr-3 pl-2',
            )}
        >
            <Icon as={ChevronLeft} className="text-primary size-5" />
            <Text numberOfLines={1} className="text-body text-primary font-medium">
                {label}
            </Text>
        </Pressable>
    );
}

function BackIcon({ onBack }: { onBack: () => void }) {
    return <IconButton icon={ChevronLeft} label="Back" onPress={onBack} />;
}

function ScreenHeader({ onBack, backLabel, title, step, className }: ScreenHeaderProps) {
    const safeTop = useSafeTopHeight();

    return (
        <View
            className={cn('flex-row items-center justify-between gap-3', className)}
            style={{ paddingTop: safeTop }}
        >
            {title === undefined ? (
                <PinnedBack
                    scrolled={<BackLink chip label={backLabel ?? 'Back'} onBack={onBack} />}
                >
                    <BackLink label={backLabel ?? 'Back'} onBack={onBack} />
                </PinnedBack>
            ) : (
                <>
                    <PinnedBack>
                        <BackIcon onBack={onBack} />
                    </PinnedBack>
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
                <Text className="text-caption text-text-muted font-semibold">{step}</Text>
            )}
        </View>
    );
}

export type { ScreenHeaderProps };
export { ScreenHeader };
