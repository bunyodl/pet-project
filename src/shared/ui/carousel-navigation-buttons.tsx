import { ArrowLeft, ArrowRight } from 'lucide-react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Button, type ButtonProps } from '@/shared/ui/button';
import { useCarousel } from '@/shared/ui/carousel';
import { Icon } from '@/shared/ui/icon';

type CarouselNavigationButtonsProps = {
    prevButtonClassName?: string;
    nextButtonClassName?: string;
    disabledOnMobile?: boolean;
};

const HIT_SLOP = 8;

function CarouselPrevious({
    className,
    variant = 'outline',
    size = 'icon',
    ...props
}: ButtonProps) {
    const { scrollPrev, canScrollPrev } = useCarousel();
    return (
        <Button
            aria-label="Previous slide"
            hitSlop={HIT_SLOP}
            variant={variant}
            size={size}
            className={cn(
                'absolute top-1/2 -left-12 size-8 -translate-y-1/2 rounded-full',
                className,
            )}
            disabled={!canScrollPrev}
            onPress={scrollPrev}
            {...props}
        >
            <Icon as={ArrowLeft} />
        </Button>
    );
}

function CarouselNext({
    className,
    variant = 'outline',
    size = 'icon',
    ...props
}: ButtonProps) {
    const { scrollNext, canScrollNext } = useCarousel();
    return (
        <Button
            aria-label="Next slide"
            hitSlop={HIT_SLOP}
            variant={variant}
            size={size}
            className={cn(
                'absolute top-1/2 -right-12 size-8 -translate-y-1/2 rounded-full',
                className,
            )}
            disabled={!canScrollNext}
            onPress={scrollNext}
            {...props}
        >
            <Icon as={ArrowRight} />
        </Button>
    );
}

const BASE_BUTTON_CLASS =
    'top-1/3 z-10 size-7 -translate-y-[30%] items-center justify-center rounded-full bg-secondary active:bg-secondary/80';

/** Web hides these below 768px with `disabledOnMobile`; the app is always there. */
function CarouselNavigationButtons({
    prevButtonClassName,
    nextButtonClassName,
    disabledOnMobile = false,
}: CarouselNavigationButtonsProps) {
    if (disabledOnMobile) return null;
    return (
        <>
            <CarouselPrevious
                variant="default"
                className={cn(BASE_BUTTON_CLASS, prevButtonClassName)}
            />
            <CarouselNext
                variant="default"
                className={cn(BASE_BUTTON_CLASS, nextButtonClassName)}
            />
        </>
    );
}

export { CarouselNavigationButtons, CarouselNext, CarouselPrevious };
