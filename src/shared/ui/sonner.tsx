import { Check, CircleAlert, Info } from 'lucide-react-native';
import { Toaster as SonnerToaster } from 'sonner-native';
import { useResolveClassNames } from 'uniwind';

import { Icon } from '@/shared/ui/icon';
import { toastRiseIn } from '@/shared/ui/toast-rise-in';

const TOAST_DURATION_MS = 4000;
const TAB_BAR_HEIGHT = 84;
const TOAST_BOTTOM_OFFSET = TAB_BAR_HEIGHT + 12;

const ICON_CLASS = 'size-4.5 text-on-dark';

function Toaster() {
    const ink = useResolveClassNames(
        'bg-ink rounded-lg px-3.5 py-3 shadow-toast',
    );
    const loss = useResolveClassNames('bg-loss-toast');
    const title = useResolveClassNames(
        'text-body-sm font-normal leading-[1.35] text-on-dark',
    );

    return (
        <SonnerToaster
            theme="light"
            position="bottom-center"
            richColors={false}
            offset={TOAST_BOTTOM_OFFSET}
            duration={TOAST_DURATION_MS}
            animation={{ enter: toastRiseIn }}
            icons={{
                success: (
                    <Icon as={Check} strokeWidth={2.2} className={ICON_CLASS} />
                ),
                error: (
                    <Icon
                        as={CircleAlert}
                        strokeWidth={2}
                        className={ICON_CLASS}
                    />
                ),
                warning: (
                    <Icon
                        as={CircleAlert}
                        strokeWidth={2}
                        className={ICON_CLASS}
                    />
                ),
                info: <Icon as={Info} strokeWidth={2} className={ICON_CLASS} />,
            }}
            style={{
                ...ink,
                borderWidth: 0,
                elevation: 0,
                shadowOpacity: 0,
            }}
            toastOptions={{
                error: loss,
                titleStyle: title,
                toastContentStyle: { gap: 10 },
            }}
        />
    );
}

export { Toaster };
