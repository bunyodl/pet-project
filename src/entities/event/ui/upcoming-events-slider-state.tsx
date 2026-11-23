import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Skeleton } from '@/shared/ui/skeleton';
import { TypographyH5, TypographySmall } from '@/shared/ui/typography';

interface UpcomingEventsLoadingStateProps {
    className?: string;
}

interface UpcomingEventsErrorStateProps {
    className?: string;
    title?: string;
    message?: string;
}

interface UpcomingEventsEmptyStateProps {
    className?: string;
    message?: string;
}

const STATE_BOX = 'relative w-full items-center justify-center';
const BAR = 'rounded-md bg-line-1';

/**
 * Loading state component for upcoming events slider - shows skeleton of the slider
 */
export function UpcomingEventsLoadingState({
    className,
}: UpcomingEventsLoadingStateProps) {
    // Web's two nav-button skeletons are `hidden` below 768 px: not rendered.
    return (
        <View className={cn('relative w-full overflow-hidden', className)}>
            <View className="mx-0 pr-10">
                <View className="flex-row gap-3">
                    {Array.from({ length: 6 }, (_, index) => (
                        <View
                            // biome-ignore lint/suspicious/noArrayIndexKey: identical placeholders, never reordered
                            key={index}
                            className="border-line-1 bg-surface-1 w-[185px] shrink-0 overflow-hidden rounded-2xl border"
                        >
                            <Skeleton className="bg-line-1 h-[212px] w-full rounded-t-2xl rounded-b-none" />
                            <View className="border-line-1 bg-surface-1 h-[86px] flex-col justify-start border px-[10px] py-[10px]">
                                <Skeleton
                                    className={cn(BAR, 'mb-1 h-4 w-3/4')}
                                />
                                <Skeleton
                                    className={cn(BAR, 'mt-1 mb-2 h-3.5 w-2/3')}
                                />
                                <Skeleton
                                    className={cn(BAR, 'mt-2 h-3.5 w-1/2')}
                                />
                            </View>
                        </View>
                    ))}
                </View>
            </View>
        </View>
    );
}

/**
 * Error state component for upcoming events slider
 */
export function UpcomingEventsErrorState({
    className,
    title = 'Unable to load events',
    message = 'Please try again later',
}: UpcomingEventsErrorStateProps) {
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
 * Empty state component for upcoming events slider
 */
export function UpcomingEventsEmptyState({
    className,
    message = 'No upcoming events at this time',
}: UpcomingEventsEmptyStateProps) {
    return (
        <View className={cn(STATE_BOX, className)}>
            <TypographyH5 className="text-center text-lg">
                {message}
            </TypographyH5>
        </View>
    );
}
