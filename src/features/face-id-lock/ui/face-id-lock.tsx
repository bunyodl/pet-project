import type { ReactNode } from 'react';
import { View } from 'react-native';

import { useFaceIdLock } from '@/features/face-id-lock/model/hooks/use-face-id-lock';
import { LockCover } from '@/features/face-id-lock/ui/lock-cover';
import { LockScreen } from '@/features/face-id-lock/ui/lock-screen';

import { FullWindowOverlay } from '@/shared/ui/dialog';

export function FaceIdLock({ children }: { children: ReactNode }) {
    const { locked, covered, failure } = useFaceIdLock();
    const shown = locked || covered;

    return (
        <>
            <View
                testID="face-id-lock-app"
                collapsable={false}
                className="flex-1"
                aria-hidden={shown}
                accessibilityElementsHidden={shown}
                importantForAccessibility={shown ? 'no-hide-descendants' : 'auto'}
            >
                {children}
            </View>
            {shown ? (
                <FullWindowOverlay>
                    {locked ? <LockScreen failure={failure} /> : <LockCover />}
                </FullWindowOverlay>
            ) : null}
        </>
    );
}
