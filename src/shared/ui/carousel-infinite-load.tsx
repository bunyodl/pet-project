import { useCarouselNearEndInfiniteScroll } from '@/shared/hooks/use-carousel-near-end-infinite-scroll';
import { useCarousel } from '@/shared/ui/carousel';

interface CarouselInfiniteLoadProps {
    slideCount: number;
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    fetchNextPage: () => void;
}

/** Renders nothing: wires the carousel's last visible slide to fetchNextPage. */
export function CarouselInfiniteLoad({
    slideCount,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
}: CarouselInfiniteLoadProps) {
    const { lastVisibleIndex } = useCarousel();

    useCarouselNearEndInfiniteScroll({
        lastVisibleIndex,
        slideCount,
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    });

    return null;
}
