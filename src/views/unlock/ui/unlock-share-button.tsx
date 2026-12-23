import { Button } from '@/shared/ui/button';

import { shareMoment } from '../model/share-moment';
import type { UnlockContent } from '../types/unlock-content.type';
import { AchievementShareButton } from './achievement-share-button';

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
