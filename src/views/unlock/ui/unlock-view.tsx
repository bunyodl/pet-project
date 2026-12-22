import { useRouter } from 'expo-router';

import { routes } from '@/shared/config/routes';

import { parseUnlockKind } from '../lib/parse-unlock-kind';
import { useUnlock } from '../model/hooks/use-unlock';
import { UnlockScreen } from './unlock-screen';

type UnlockViewProps = {
    kind: string | undefined;
    eventSlug: string | undefined;
};

export function UnlockView({ kind, eventSlug }: UnlockViewProps) {
    const router = useRouter();
    const { content, shareOn } = useUnlock(parseUnlockKind(kind));

    function onContinue() {
        if (eventSlug) router.navigate(routes.recap(eventSlug));
        else if (router.canGoBack()) router.back();
        else router.navigate(routes.predictions);
    }

    return (
        <UnlockScreen
            content={content}
            showShare={shareOn}
            onContinue={onContinue}
        />
    );
}
