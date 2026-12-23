import {
    GAP_ABOVE_INSET,
    GAP_ABOVE_TAB_BAR,
    TAB_BAR_CONTENT_HEIGHT,
    TAB_BAR_GROUP,
    TAB_BAR_MIN_BOTTOM_PADDING,
} from '@/shared/config/kit/sonner';

export function bottomOffset(group: string | undefined, bottomInset: number): number {
    if (group !== TAB_BAR_GROUP) {
        return bottomInset + GAP_ABOVE_INSET;
    }
    const tabBarHeight = TAB_BAR_CONTENT_HEIGHT + Math.max(TAB_BAR_MIN_BOTTOM_PADDING, bottomInset);
    return tabBarHeight + GAP_ABOVE_TAB_BAR;
}
