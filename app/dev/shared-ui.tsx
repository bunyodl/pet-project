import { type ReactNode, useState } from 'react';
import { ScrollView, View } from 'react-native';

import { Carousel, CarouselContent, CarouselItem } from '@/shared/ui/carousel';
import {
    CarouselNavigationButtons,
    CarouselNext,
    CarouselPrevious,
} from '@/shared/ui/carousel-navigation-buttons';
import { ExpandableList } from '@/shared/ui/expandable-list';
import { ShowMoreLessButton } from '@/shared/ui/show-more-less-button';
import { Text } from '@/shared/ui/text';

const SLIDES = ['slide-1', 'slide-2', 'slide-3'];
const ROWS = ['Row 1', 'Row 2', 'Row 3', 'Row 4', 'Row 5', 'Row 6'];

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3">
            <Text className="text-lg font-semibold">{title}</Text>
            {children}
        </View>
    );
}

function Slider({ loop, children }: { loop: boolean; children: ReactNode }) {
    return (
        <Carousel opts={{ loop, align: 'center' }} slideSize={388} slideGap={8}>
            <CarouselContent>
                {SLIDES.map((id, i) => (
                    <CarouselItem key={id}>
                        <View className="bg-card border-border h-[233px] items-center justify-center rounded-lg border">
                            <Text className="text-xl font-bold">
                                {`Slide ${i + 1}`}
                            </Text>
                        </View>
                    </CarouselItem>
                ))}
            </CarouselContent>
            {children}
        </Carousel>
    );
}

function ShowMoreDemo() {
    const [expanded, setExpanded] = useState(false);
    return (
        <ShowMoreLessButton
            isExpanded={expanded}
            onToggle={() => setExpanded(e => !e)}
        />
    );
}

export default function SharedUiScreen() {
    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 px-4 pt-safe pb-12"
        >
            <Text className="text-2xl font-bold">Shared UI</Text>
            <Section title="Fight week arrows (looping)">
                <Slider loop>
                    <CarouselNavigationButtons
                        prevButtonClassName="left-4"
                        nextButtonClassName="right-4"
                    />
                </Slider>
            </Section>
            <Section title="disabledOnMobile (no arrows)">
                <Slider loop>
                    <CarouselNavigationButtons disabledOnMobile />
                </Slider>
            </Section>
            <Section title="Plain arrows, not looping">
                <Slider loop={false}>
                    <CarouselPrevious className="left-2" />
                    <CarouselNext className="right-2" />
                </Slider>
            </Section>
            {/* Above the button pair: the first "Show more" on the page. */}
            <Section title="Expandable list, 3 of 6">
                <ExpandableList initialVisibleCount={3}>
                    {ROWS.map(row => (
                        <View
                            key={row}
                            className="bg-card border-border rounded-lg border p-4"
                        >
                            <Text>{row}</Text>
                        </View>
                    ))}
                </ExpandableList>
            </Section>
            <Section title="Show more / less">
                <ShowMoreDemo />
                <ShowMoreLessButton isExpanded onToggle={() => undefined} />
            </Section>
        </ScrollView>
    );
}
