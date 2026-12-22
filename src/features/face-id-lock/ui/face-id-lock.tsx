import { useFaceIdLock } from '@/features/face-id-lock/model/hooks/use-face-id-lock';
import { LockScreen } from '@/features/face-id-lock/ui/lock-screen';

export function FaceIdLock() {
    const { locked, covered } = useFaceIdLock();

    return locked || covered ? <LockScreen /> : null;
}
