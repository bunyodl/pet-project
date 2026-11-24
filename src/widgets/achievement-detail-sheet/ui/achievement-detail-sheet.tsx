import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import { BottomSheet } from '@/shared/ui/bottom-sheet';
import { Button } from '@/shared/ui/button';

import { PinActions } from './pin-actions';
import { SheetHeader } from './sheet-header';

type AchievementDetailSheetProps = {
    entry: AchievementEntry | null;
    entries: AchievementEntry[];
    onClose: () => void;
};

export function AchievementDetailSheet({
    entry,
    entries,
    onClose,
}: AchievementDetailSheetProps) {
    return (
        <BottomSheet
            open={entry !== null}
            onOpenChange={open => {
                if (!open) onClose();
            }}
            className="items-center gap-3"
        >
            {entry === null ? null : (
                <>
                    <SheetHeader entry={entry} />
                    {entry.earnedAt === null ? null : (
                        <PinActions
                            entry={entry}
                            entries={entries}
                            onClose={onClose}
                        />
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
