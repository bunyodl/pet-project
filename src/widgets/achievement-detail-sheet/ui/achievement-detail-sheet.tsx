import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import { BottomSheet } from '@/shared/ui/bottom-sheet';
import { Button } from '@/shared/ui/button';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

import { PinActions } from './pin-actions';
import { SheetHeader } from './sheet-header';

interface AchievementDetailSheetProps {
    entry: AchievementEntry | null;
    entries: AchievementEntry[];
    onClose: () => void;
    returnFocusRef?: FocusTarget;
}

export function AchievementDetailSheet({
    entry,
    entries,
    onClose,
    returnFocusRef,
}: AchievementDetailSheetProps) {
    return (
        <BottomSheet
            open={entry !== null}
            onOpenChange={open => {
                if (!open) {
                    onClose();
                }
            }}
            className="items-center gap-3"
            returnFocusRef={returnFocusRef}
        >
            {entry === null ? null : (
                <>
                    <SheetHeader entry={entry} />
                    {entry.earnedAt === null ? null : (
                        <PinActions entry={entry} entries={entries} />
                    )}
                </>
            )}
            <Button
                variant="ghost"
                className="h-11"
                textClassName="text-text-secondary font-medium"
                onPress={onClose}
            >
                Close
            </Button>
        </BottomSheet>
    );
}
