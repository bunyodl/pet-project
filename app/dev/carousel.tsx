import { type ReactNode, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import {
    Carousel,
    type CarouselApi,
    CarouselContent,
    CarouselItem,
    useCarousel,
} from '@/shared/ui/carousel';
import { CarouselInfiniteLoad } from '@/shared/ui/carousel-infinite-load';

const CARD = 'bg-card border-border rounded-lg border';
const HEIGHTS = [150, 210, 180, 240, 160, 200];

const slideIds = (count: number) =>
    Array.from({ length: count }, (_, i) => `slide-${i}`);

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-2">
            <Text className="text-foreground text-lg font-semibold">
                {title}
            </Text>
            {children}
        </View>
    );
}

function Readout() {
    const c = useCarousel();
    return (
        <Text className="text-muted-foreground mt-1 text-xs">
            {`selectedIndex ${c.selectedIndex} | lastVisibleIndex ${c.lastVisibleIndex} | canScrollPrev ${c.canScrollPrev} | canScrollNext ${c.canScrollNext} | slides ${c.slideCount}`}
        </Text>
    );
}

function Label({ index, size }: { index: number; size: string }) {
    return (
        <View className="items-center justify-center" style={{ flex: 1 }}>
            <Text className="text-foreground text-xl font-bold">
                {`Slide ${index + 1}`}
            </Text>
            <Text className="text-muted-foreground text-xs">{size}</Text>
        </View>
    );
}

function FightWeek({ slides }: { slides: number }) {
    const [api, setApi] = useState<CarouselApi>();
    return (
        <View className="gap-2">
            <Carousel
                opts={{ loop: true, align: 'center' }}
                slideSize={388}
                slideGap={8}
                setApi={setApi}
                aria-label={`Fight week ${slides}`}
            >
                <CarouselContent>
                    {slideIds(slides).map((id, i) => (
                        <CarouselItem key={id} className="max-h-[233px]">
                            <View className={`${CARD} h-[233px]`}>
                                <Label index={i} size="380 x 233" />
                            </View>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <Readout />
            </Carousel>
            {slides > 1 && (
                <View className="flex-row gap-3">
                    <Pressable
                        role="button"
                        aria-label="Demo previous"
                        className="bg-card border-border rounded-md border px-3 py-2"
                        onPress={() => api?.scrollPrev()}
                    >
                        <Text className="text-foreground">Prev</Text>
                    </Pressable>
                    <Pressable
                        role="button"
                        aria-label="Demo next"
                        className="bg-card border-border rounded-md border px-3 py-2"
                        onPress={() => api?.scrollNext()}
                    >
                        <Text className="text-foreground">Next</Text>
                    </Pressable>
                </View>
            )}
        </View>
    );
}

function ComingUp({ initial, paged }: { initial: number; paged?: boolean }) {
    const [count, setCount] = useState(initial);
    const [pages, setPages] = useState(0);
    const [fetching, setFetching] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);

    const fetchNextPage = () => {
        setFetching(true);
        timer.current = setTimeout(() => {
            setCount(c => c + 4);
            setPages(p => p + 1);
            setFetching(false);
        }, 600);
    };

    return (
        <View className="gap-1">
            <Carousel
                opts={{ align: 'start', loop: true, slidesToScroll: 1 }}
                slideSize={199}
                slideGap={12}
                aria-label={`Coming up next ${initial}`}
            >
                <CarouselContent>
                    {slideIds(count).map((id, i) => (
                        <CarouselItem key={id} className={CARD}>
                            <View
                                style={{
                                    height: HEIGHTS[i % HEIGHTS.length],
                                }}
                            >
                                <Label
                                    index={i}
                                    size={`187 x ${HEIGHTS[i % HEIGHTS.length]}`}
                                />
                            </View>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                {paged && (
                    <CarouselInfiniteLoad
                        slideCount={count}
                        hasNextPage={pages < 2}
                        isFetchingNextPage={fetching}
                        fetchNextPage={fetchNextPage}
                    />
                )}
                <Readout />
            </Carousel>
            {paged && (
                <Text className="text-muted-foreground text-xs">
                    {`fake pager: ${count} slides, ${pages} of 2 pages added, fetching ${fetching}`}
                </Text>
            )}
        </View>
    );
}

function Services() {
    return (
        <Carousel
            opts={{ align: 'start', loop: true, slidesToScroll: 1 }}
            slideSize={316}
            slideGap={16}
            aria-label="Services"
        >
            <CarouselContent>
                {slideIds(5).map((id, i) => (
                    <CarouselItem key={id} className="max-h-[188px]">
                        <View className={`${CARD} h-[188px]`}>
                            <Label index={i} size="300 x 188" />
                        </View>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <Readout />
        </Carousel>
    );
}

export default function CarouselScreen() {
    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 px-6 pt-safe pb-12"
        >
            <Text className="text-foreground text-2xl font-bold">Carousel</Text>
            <Text className="text-muted-foreground text-sm">
                Page content above the sliders. Drag a slider sideways; a
                vertical drag on it scrolls this page.
            </Text>
            <Section title="Fight week, 1 slide">
                <FightWeek slides={1} />
            </Section>
            <Section title="Fight week, 3 slides">
                <FightWeek slides={3} />
            </Section>
            <Section title="Coming up next, 2 slides">
                <ComingUp initial={2} />
            </Section>
            <Section title="Coming up next, 8 slides and load more">
                <ComingUp initial={8} paged />
            </Section>
            <Section title="Services, 5 slides">
                <Services />
            </Section>
            <Text className="text-muted-foreground text-sm">
                Page content below the sliders.
            </Text>
        </ScrollView>
    );
}
