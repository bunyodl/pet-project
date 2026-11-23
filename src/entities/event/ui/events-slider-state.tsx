import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Skeleton } from '@/shared/ui/skeleton';
import { TypographyH5, TypographySmall } from '@/shared/ui/typography';

interface EventsLoadingStateProps {
    className?: string;
    numberOfSlides?: number;
}

interface EventsErrorStateProps {
    className?: string;
    title?: string;
    message?: string;
}

interface EventsEmptyStateProps {
    className?: string;
    message?: string;
}

const NAV_BUTTON =
    'absolute top-[30%] z-10 size-7 -translate-y-[30%] rounded-full bg-line-1';
const STATE_BOX =
    'relative mx-auto w-full max-w-[1120px] items-center justify-center px-6 py-[30px]';

/**
 * Loading state component for events slider - shows skeleton of the slider
 */
export function EventsLoadingState({
    className,
    numberOfSlides = 3,
}: EventsLoadingStateProps) {
    return (
        <View
            className={cn(
                'relative mx-auto my-[30px] w-full max-w-[1120px] overflow-hidden px-6',
                className,
            )}
        >
            <Skeleton className={cn(NAV_BUTTON, 'left-10')} />
            <Skeleton className={cn(NAV_BUTTON, 'right-10')} />

            <View className="overflow-hidden">
                <View className="flex-row justify-center gap-2">
                    {Array.from({ length: numberOfSlides }, (_, index) => (
                        <View
                            // biome-ignore lint/suspicious/noArrayIndexKey: identical placeholders, never reordered
                            key={index}
                            className="bg-background w-[380px] shrink-0 overflow-hidden rounded-2xl"
                        >
                            <Skeleton className="bg-line-1 h-[131px] w-full rounded-t-2xl rounded-b-none" />
                            <View className="border-line-1 bg-surface-1 h-[68px] flex-col justify-center border px-4 py-3">
                                <Skeleton className="bg-line-1 mb-1 h-4 w-3/4 rounded-md" />
                                <Skeleton className="bg-line-1 h-3.5 w-1/2 rounded-md" />
                            </View>
                        </View>
                    ))}
                </View>
            </View>
        </View>
    );
}

/**
 * Error state component for events slider
 */
export function EventsErrorState({
    className,
    title = 'Unable to load events',
    message = 'Please try again later',
}: EventsErrorStateProps) {
    return (
        <View className={cn(STATE_BOX, className)}>
            <TypographyH5 className="mb-2 text-center text-lg">
                {title}
            </TypographyH5>
            <TypographySmall className="text-tertiary text-center">
                {message}
            </TypographySmall>
        </View>
    );
}

/**
 * Empty state component for events slider
 */
export function EventsEmptyState({
    className,
    message = 'No upcoming events at this time',
}: EventsEmptyStateProps) {
    return (
        <View className={cn(STATE_BOX, className)}>
            <TypographyH5 className="text-center text-lg">
                {message}
            </TypographyH5>
        </View>
    );
}
