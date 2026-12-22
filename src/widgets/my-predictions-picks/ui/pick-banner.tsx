import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import {
    badgeTextVariants,
    badgeVariants,
    bannerTextVariants,
    bannerVariants,
} from '../config/banner-variants';
import type { PickBannerData } from '../types/pick-row.type';

export function PickBanner({ banner }: { banner: PickBannerData }) {
    const { tone, message, badge } = banner;

    return (
        <View className={bannerVariants({ tone })}>
            <Text numberOfLines={1} className={bannerTextVariants({ tone })}>
                {message}
            </Text>
            <View className={badgeVariants({ tone })}>
                <Text className={badgeTextVariants({ tone })}>{badge}</Text>
            </View>
        </View>
    );
}
