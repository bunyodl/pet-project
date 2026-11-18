import { View } from 'react-native';

import { Carousel, CarouselContent, CarouselItem } from '@/shared/ui/carousel';

import { servicesData } from '../../model/services-data';
import { ServiceCard } from './service-card';

// Web hides the arrow buttons below 768 px (`disabledOnMobile`).
export function ServiceSlider() {
    return (
        <View className="relative w-full">
            <Carousel
                opts={{ align: 'start', loop: true, slidesToScroll: 1 }}
                slideSize={316}
                slideGap={16}
                className="w-full"
            >
                <CarouselContent>
                    {servicesData.map(service => (
                        <CarouselItem
                            key={service.id}
                            className="max-h-[188px]"
                        >
                            <ServiceCard service={service} />
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </View>
    );
}
