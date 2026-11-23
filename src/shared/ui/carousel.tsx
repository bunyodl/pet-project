import {
    Children,
    createContext,
    isValidElement,
    type ReactElement,
    type ReactNode,
    type RefObject,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import { type LayoutChangeEvent, View, type ViewProps } from 'react-native';
import {
    Easing,
    type SharedValue,
    useAnimatedReaction,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import {
    type CarouselPanGesture,
    type CarouselRef,
    Carousel as Pager,
} from 'react-native-reanimated-carousel';
import { scheduleOnRN } from 'react-native-worklets';

import { cn } from '@/shared/lib/class-names/cn';

type CarouselApi = {
    scrollPrev: () => void;
    scrollNext: () => void;
    canScrollPrev: () => boolean;
    canScrollNext: () => boolean;
};

type CarouselOptions = {
    loop?: boolean;
    align?: 'start' | 'center';
    slidesToScroll?: 1;
};

type CarouselProps = ViewProps & {
    opts?: CarouselOptions;
    /** Width of one slide including its gap (web `basis`). */
    slideSize: number;
    /** Gap before each slide (web `pl-*`, with `-ml-*` on the content). */
    slideGap?: number;
    /** Slide area height; without it the tallest slide sets it. */
    height?: number;
    setApi?: (api: CarouselApi) => void;
    onLastVisibleIndexChange?: (index: number | null) => void;
    className?: string;
};

type CarouselContextValue = {
    scrollPrev: () => void;
    scrollNext: () => void;
    canScrollPrev: boolean;
    canScrollNext: boolean;
    selectedIndex: number;
    lastVisibleIndex: number | null;
    slideCount: number;
};

type SlideContextValue = {
    slideSize: number;
    slideGap: number;
    slideHeight: number;
    reportHeight: (height: number) => void;
};

type Geometry = {
    slideSize: number;
    width: number;
    shift: number;
    count: number;
    loop: boolean;
    maxProgress: number;
};

const CarouselContext = createContext<CarouselContextValue | null>(null);
const SlideContext = createContext<SlideContextValue | null>(null);
const EDGE_TOLERANCE = 0.01;
const SLIDE_MS = 500;
// Joins slide keys into one comparable string for the pager's data.
const KEY_SEPARATOR = '\u0000';

function useCarousel() {
    const context = useContext(CarouselContext);
    if (!context) {
        throw new Error('useCarousel must be used within a <Carousel />');
    }
    return context;
}

function mod(value: number, divisor: number) {
    'worklet';
    return ((value % divisor) + divisor) % divisor;
}

/**
 * [selected, last visible (-1 none), can go back, can go forward] at pager
 * progress `p`. Slide boxes sit at `(j - p) * size + shift`, visible when
 * they overlap [0, width] (what Embla's slidesInView counts).
 */
function readProgress(p: number, g: Geometry) {
    'worklet';
    const { slideSize: size, width, shift, count, loop, maxProgress } = g;
    const first = Math.floor(p - (shift + size) / size) + 1;
    const last = Math.ceil(p + (width - shift) / size) - 1;
    let lastVisible = Math.min(count - 1, last);
    let selected = Math.min(count - 1, Math.max(0, Math.round(p)));
    if (loop) {
        selected = mod(Math.round(p), count);
        lastVisible = count - 1;
        if (last - first + 1 < count) {
            lastVisible = -1;
            for (let j = first; j <= last; j++) {
                lastVisible = Math.max(lastVisible, mod(j, count));
            }
        }
    }
    const canBack = loop || p > EDGE_TOLERANCE;
    const canForward = loop || p < maxProgress - EDGE_TOLERANCE;
    return [selected, lastVisible, canBack ? 1 : 0, canForward ? 1 : 0];
}

function useSlides(children: ReactNode) {
    const all = Children.toArray(children);
    const content = all.find(
        (child): child is ReactElement<{ children?: ReactNode }> =>
            isValidElement(child) && child.type === CarouselContent,
    );
    const slides = Children.toArray(content?.props.children).filter(
        isValidElement,
    );
    // The pager's data is the keys: it re-syncs its position on any change of
    // `data`, and the slide elements are new objects on every render.
    const signature = slides.map(slide => slide.key).join(KEY_SEPARATOR);
    const keys = useMemo(
        () => (signature ? signature.split(KEY_SEPARATOR) : []),
        [signature],
    );
    return {
        keys,
        slideByKey: new Map(slides.map(slide => [String(slide.key), slide])),
        others: all.filter(child => child !== content),
    };
}

/** Selected, last visible and edge flags, from the pager's progress. */
function useReadout(geometry: Geometry, progress: SharedValue<number>) {
    const [readout, setReadout] = useState<number[] | null>(null);
    useAnimatedReaction(
        () =>
            geometry.width > 0 && geometry.count > 0
                ? readProgress(progress.value, geometry)
                : null,
        (next, previous) => {
            const same =
                next === previous ||
                (!!next &&
                    !!previous &&
                    next.every((v, i) => v === previous[i]));
            if (!same) scheduleOnRN(setReadout, next);
        },
    );
    return {
        selectedIndex: readout?.[0] ?? 0,
        lastVisibleIndex: (readout?.[1] ?? -1) >= 0 ? readout?.[1] : null,
        canScrollPrev: readout?.[2] === 1,
        canScrollNext: readout?.[3] === 1,
    };
}

function useSlideStep(
    pagerRef: RefObject<CarouselRef | null>,
    offset: SharedValue<number>,
    { slideSize, loop, maxProgress }: Geometry,
) {
    return useCallback(
        (direction: 1 | -1) => {
            if (loop) {
                if (direction > 0) pagerRef.current?.next();
                else pagerRef.current?.prev();
                return;
            }
            // Not looping, the pager's own page step ignores the end trim.
            const page = Math.round(-offset.value / slideSize);
            const target = -(page + direction) * slideSize;
            offset.value = withTiming(
                Math.min(0, Math.max(-maxProgress * slideSize, target)),
                { duration: SLIDE_MS, easing: Easing.out(Easing.poly(4)) },
            );
        },
        [loop, maxProgress, offset, pagerRef, slideSize],
    );
}

// Module level: the pager rebuilds its gesture whenever this changes.
function configureGesture(gesture: CarouselPanGesture) {
    'worklet';
    // Mostly vertical drags go to the page scroll.
    gesture.activeOffsetX([-10, 10]);
    gesture.failOffsetY([-10, 10]);
    // Only the web preview reads this one.
    gesture.config.touchAction = 'pan-y';
}

function Carousel({
    opts,
    slideSize,
    slideGap = 16,
    height,
    setApi,
    onLastVisibleIndexChange,
    className,
    children,
    onLayout,
    ...props
}: CarouselProps) {
    const [width, setWidth] = useState(0);
    const [tallest, setTallest] = useState(0);
    const pagerRef = useRef<CarouselRef>(null);
    const progress = useSharedValue(0);
    const offset = useSharedValue(0);
    const { keys, slideByKey, others } = useSlides(children);
    const count = keys.length;

    // Embla loops only with 2+ slides wider than the viewport; else it rests
    // at the start with the first card flush left.
    const loop = !!opts?.loop && count > 1 && count * slideSize > width;
    const centered = loop && (opts?.align ?? 'center') === 'center';
    const shift = centered ? (width - slideSize) / 2 : -slideGap;
    // Not looping, the strip is `slideGap` wider so scrolling stops with the
    // last card flush right (the first slide's gap hangs off the left), and
    // never past the last slide's start (Embla has no snap beyond it).
    const stripWidth = loop ? width : Math.max(width + slideGap, slideSize);
    const maxProgress = loop
        ? 0
        : Math.max(0, (count * slideSize - stripWidth) / slideSize);
    const slideHeight = height ?? tallest;

    const geometry = useMemo<Geometry>(
        () => ({ slideSize, width, shift, count, loop, maxProgress }),
        [slideSize, width, shift, count, loop, maxProgress],
    );
    const readout = useReadout(geometry, progress);
    const { canScrollPrev, canScrollNext, lastVisibleIndex } = readout;
    const step = useSlideStep(pagerRef, offset, geometry);
    const scrollPrev = useCallback(() => step(-1), [step]);
    const scrollNext = useCallback(() => step(1), [step]);

    const flags = useRef({ canScrollPrev, canScrollNext });
    useEffect(() => {
        flags.current = { canScrollPrev, canScrollNext };
    }, [canScrollPrev, canScrollNext]);
    useEffect(() => {
        setApi?.({
            scrollPrev,
            scrollNext,
            canScrollPrev: () => flags.current.canScrollPrev,
            canScrollNext: () => flags.current.canScrollNext,
        });
    }, [setApi, scrollPrev, scrollNext]);
    useEffect(() => {
        onLastVisibleIndexChange?.(lastVisibleIndex ?? null);
    }, [onLastVisibleIndexChange, lastVisibleIndex]);

    const reportHeight = useCallback((measured: number) => {
        setTallest(previous =>
            measured > previous + 0.5 ? measured : previous,
        );
    }, []);
    const itemAnimation = useMemo(
        () => (value: number) => {
            'worklet';
            return { transform: [{ translateX: value * slideSize + shift }] };
        },
        [slideSize, shift],
    );
    const style = useMemo(
        () => ({ width: stripWidth, height: slideHeight || undefined }),
        [stripWidth, slideHeight],
    );

    return (
        <CarouselContext.Provider
            value={{
                scrollPrev,
                scrollNext,
                canScrollPrev,
                canScrollNext,
                selectedIndex: readout.selectedIndex,
                lastVisibleIndex: lastVisibleIndex ?? null,
                slideCount: count,
            }}
        >
            <SlideContext.Provider
                value={{ slideSize, slideGap, slideHeight, reportHeight }}
            >
                <View
                    role="region"
                    aria-roledescription="carousel"
                    className={cn('relative overflow-hidden', className)}
                    {...props}
                    onLayout={(event: LayoutChangeEvent) => {
                        setWidth(event.nativeEvent.layout.width);
                        onLayout?.(event);
                    }}
                >
                    {width > 0 && count > 0 && (
                        <Pager
                            ref={pagerRef}
                            data={keys}
                            keyExtractor={key => key}
                            renderItem={({ item }) =>
                                slideByKey.get(item) ?? <View />
                            }
                            loop={loop}
                            itemSize={slideSize}
                            itemAnimation={itemAnimation}
                            style={style}
                            scrollEnabled={loop || maxProgress > 0}
                            overscrollEnabled={false}
                            progress={progress}
                            scrollOffsetValue={offset}
                            onConfigurePanGesture={configureGesture}
                        />
                    )}
                    {others}
                </View>
            </SlideContext.Provider>
        </CarouselContext.Provider>
    );
}

/** Only groups the slides; `Carousel` reads its children. */
function CarouselContent({ children }: { children?: ReactNode }) {
    return <>{children}</>;
}

/** One slide: `className` styles the card, the gap is the slide's own. */
function CarouselItem({
    className,
    children,
}: {
    className?: string;
    children?: ReactNode;
}) {
    const slide = useContext(SlideContext);
    if (!slide) {
        throw new Error('<CarouselItem /> must be used within a <Carousel />');
    }
    return (
        <View style={{ width: slide.slideSize, paddingLeft: slide.slideGap }}>
            <View
                role="group"
                aria-roledescription="slide"
                className={className}
                style={{ minHeight: slide.slideHeight }}
                onLayout={event =>
                    slide.reportHeight(event.nativeEvent.layout.height)
                }
            >
                {children}
            </View>
        </View>
    );
}

export {
    Carousel,
    type CarouselApi,
    CarouselContent,
    CarouselItem,
    useCarousel,
};
