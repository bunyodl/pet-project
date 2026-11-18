import { View } from 'react-native';

import { TypographyH2 } from '@/shared/ui/typography';

import { ServiceSlider } from './service-cards';

export function Services() {
    return (
        <View className="px-6 py-7">
            <TypographyH2 className="mb-3">With Greyball</TypographyH2>
            <ServiceSlider />
        </View>
    );
}
