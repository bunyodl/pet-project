import { useSegments } from 'expo-router';
import { Check, CircleAlert, Info } from 'lucide-react-native';
import { useContext } from 'react';
import { Platform } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { Toaster as SonnerToaster } from 'sonner-native';
import { useResolveClassNames } from 'uniwind';

import { Icon } from '@/shared/ui/icon';
import { toastFadeIn, toastRiseIn } from '@/shared/ui/toast-rise-in';

const TOAST_DURATION_MS = 4000;
const TAB_BAR_CONTENT_HEIGHT = 60;
const TAB_BAR_MIN_BOTTOM_PADDING = 24;
const GAP_ABOVE_TAB_BAR = 20;
const GAP_ABOVE_INSET = 16;
const TAB_BAR_GROUP = '(site)';

const ICON_CLASS = 'size-4.5 text-on-dark';
const ICONS = {
    success: <Icon as={Check} strokeWidth={2.2} className={ICON_CLASS} />,
    error: <Icon as={CircleAlert} strokeWidth={2} className={ICON_CLASS} />,
    warning: <Icon as={CircleAlert} strokeWidth={2} className={ICON_CLASS} />,
    info: <Icon as={Info} strokeWidth={2} className={ICON_CLASS} />,
};

function bottomOffset(group: string | undefined, bottomInset: number): number {
    if (group !== TAB_BAR_GROUP) {
        return bottomInset + GAP_ABOVE_INSET;
    }
    const tabBarHeight = TAB_BAR_CONTENT_HEIGHT + Math.max(TAB_BAR_MIN_BOTTOM_PADDING, bottomInset);
    return tabBarHeight + GAP_ABOVE_TAB_BAR;
}

function Toaster() {
    const ink = useResolveClassNames('bg-ink rounded-lg px-3.5 py-3 shadow-toast');
    const loss = useResolveClassNames('bg-loss-toast');
    const title = useResolveClassNames('text-body-sm font-normal leading-[1.35] text-on-dark');
    const segments: string[] = useSegments();
    const bottom = useContext(SafeAreaInsetsContext)?.bottom ?? 0;
    const fadeOnly = useReducedMotion() || Platform.OS === 'web';

    return (
        <SonnerToaster
            theme="light"
            position="bottom-center"
            richColors={false}
            offset={bottomOffset(segments[0], bottom)}
            duration={TOAST_DURATION_MS}
            visibleToasts={1}
            animation={{ enter: fadeOnly ? toastFadeIn : toastRiseIn }}
            icons={ICONS}
            style={{ ...ink, borderWidth: 0, elevation: 0, shadowOpacity: 0 }}
            toastOptions={{
                error: loss,
                titleStyle: title,
                toastContentStyle: { gap: 10 },
            }}
        />
    );
}

export { Toaster };
