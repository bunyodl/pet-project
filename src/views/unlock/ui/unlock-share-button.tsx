import { Share } from 'react-native';

import { reportError } from '@/shared/lib/error-reporter';
import { Button } from '@/shared/ui/button';

import type { UnlockContent } from '../types/unlock-content.type';
import { AchievementShareButton } from './achievement-share-button';

async function shareMoment({ title, body }: UnlockContent): Promise<void> {
    try {
        await Share.share({ message: `${title}\n${body}` });
    } catch (error) {
        reportError(error);
    }
}

export function UnlockShareButton({ content }: { content: UnlockContent }) {
    if (content.stage.kind === 'achievement') {
        return (
            <AchievementShareButton achievement={content.stage.achievement} label={content.share} />
        );
    }
    return (
        <Button variant="white" size="cta" onPress={() => void shareMoment(content)}>
            {content.share}
        </Button>
    );
}
