import { useFaceIdLock } from '@/features/face-id-lock/model/hooks/use-face-id-lock';
import { LockCover } from '@/features/face-id-lock/ui/lock-cover';
import { LockScreen } from '@/features/face-id-lock/ui/lock-screen';

import { FullWindowOverlay } from '@/shared/ui/dialog';

export function FaceIdLock() {
    const { locked, covered, failure } = useFaceIdLock();

    if (!(locked || covered)) {
        return null;
    }
    return (
        <FullWindowOverlay>
            {locked ? <LockScreen failure={failure} /> : <LockCover />}
        </FullWindowOverlay>
    );
}
