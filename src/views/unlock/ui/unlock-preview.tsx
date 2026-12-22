import { useRouter } from 'expo-router';

import { seededAchievementUnlock } from '@/shared/api/mock/achievement-unlock/get-achievement-unlock';

import { PREVIEW_FACTS, PREVIEW_TOP_PERCENT } from '../config/unlock-preview';
import { buildUnlockContent } from '../lib/build-unlock-content';
import { parseUnlockKind } from '../lib/parse-unlock-kind';
import { UnlockScreen } from './unlock-screen';

export function UnlockPreview({ kind }: { kind: string | undefined }) {
    const router = useRouter();
    const shown = parseUnlockKind(kind) ?? 'achievement';
    const content = buildUnlockContent(
        shown,
        shown === 'achievement' ? null : PREVIEW_FACTS[shown],
        seededAchievementUnlock(),
        PREVIEW_TOP_PERCENT,
    );

    return (
        <UnlockScreen
            content={content}
            showShare
            onContinue={() => router.back()}
        />
    );
}
