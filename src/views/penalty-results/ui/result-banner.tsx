import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import {
    resultBadgeTextVariants,
    resultBadgeVariants,
    resultBannerVariants,
    resultTextVariants,
} from '../config/result-banner-variants';
import type { ResultBanner as Banner } from '../types/result-banner.type';

export function ResultBanner({ banner }: { banner: Banner }) {
    const { tone, message, badge } = banner;

    return (
        <View className={resultBannerVariants({ tone })}>
            <Text numberOfLines={1} className={resultTextVariants({ tone })}>
                {message}
            </Text>
            <View className={resultBadgeVariants({ tone })}>
                <Text className={resultBadgeTextVariants({ tone })}>
                    {badge}
                </Text>
            </View>
        </View>
    );
}
