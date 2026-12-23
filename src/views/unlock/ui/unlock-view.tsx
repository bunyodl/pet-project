import { useFocusEffect, useRouter } from 'expo-router';

import { routes } from '@/shared/config/routes';
import { useHardwareBack } from '@/shared/hooks/use-hardware-back';

import { parseUnlockKind } from '../lib/parse-unlock-kind';
import { useUnlock } from '../model/hooks/use-unlock';
import { UnlockScreen } from './unlock-screen';

interface UnlockViewProps {
    kind: string | undefined;
    eventSlug: string | undefined;
}

export function UnlockView({ kind, eventSlug }: UnlockViewProps) {
    const router = useRouter();
    const { content, empty, shareOn, markSeen } = useUnlock(parseUnlockKind(kind), eventSlug);

    function onContinue() {
        markSeen();
        if (eventSlug) {
            router.dismissTo(routes.recap(eventSlug));
        } else if (router.canGoBack()) {
            router.back();
        } else {
            router.dismissTo(routes.predictions);
        }
    }

    useHardwareBack(true, onContinue);
    useFocusEffect(() => {
        if (empty) {
            onContinue();
        }
    });

    if (empty) {
        return null;
    }

    return <UnlockScreen content={content} showShare={shareOn} onContinue={onContinue} />;
}
