import { useHardwareBack } from '@/shared/hooks/use-hardware-back';
import { BottomSheet } from '@/shared/ui/bottom-sheet';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

import { formatReminderDay } from '../lib/format-reminder-time';
import type { ReminderTarget } from '../model/hooks/use-event-reminder';
import { useReopenAfterPermission } from '../model/hooks/use-reopen-after-permission';
import { RemindForm } from './remind-form';

interface RemindSheetProps {
    target: ReminderTarget;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    returnFocusRef?: FocusTarget;
}

export function RemindSheet({ target, open, onOpenChange, returnFocusRef }: RemindSheetProps) {
    const { reopen, waitForPermission, stopWaiting } = useReopenAfterPermission();
    const shown = open || reopen;
    const changeOpen = (next: boolean) => {
        if (!next) {
            stopWaiting();
        }
        onOpenChange(next);
    };
    const close = () => changeOpen(false);
    useHardwareBack(shown, close);

    return (
        <BottomSheet
            open={shown}
            onOpenChange={changeOpen}
            title="Remind Me"
            subtitle={`${target.name} · ${formatReminderDay(target.startsAt)}`}
            className="gap-4"
            returnFocusRef={returnFocusRef}
        >
            <RemindForm
                target={target}
                onClose={close}
                onTurnOnNotifications={() => {
                    waitForPermission();
                    onOpenChange(false);
                }}
            />
        </BottomSheet>
    );
}
