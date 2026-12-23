import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
    DESIGN_STATUS_BAR,
    GAP_BELOW_STATUS_BAR,
    LARGE_TITLE_EXTRA,
} from '@/shared/config/kit/safe-top';

type SafeTopVariant = 'default' | 'large-title';

function useSafeTopHeight(variant: SafeTopVariant = 'default') {
    const { top } = useSafeAreaInsets();
    const extra = variant === 'large-title' ? LARGE_TITLE_EXTRA : 0;

    return Math.max(top, DESIGN_STATUS_BAR) + GAP_BELOW_STATUS_BAR + extra;
}

function SafeTop({ variant }: { variant?: SafeTopVariant }) {
    return <View aria-hidden style={{ height: useSafeTopHeight(variant) }} />;
}

export type { SafeTopVariant };
export { SafeTop, useSafeTopHeight };
