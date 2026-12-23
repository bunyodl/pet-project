import { useHardwareBack } from '@/shared/hooks/use-hardware-back';
import { BottomSheet } from '@/shared/ui/bottom-sheet';

import { formatReminderDay } from '../lib/format-reminder-time';
import type { ReminderTarget } from '../model/hooks/use-event-reminder';
import { RemindForm } from './remind-form';

interface RemindSheetProps {
    target: ReminderTarget;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function RemindSheet({ target, open, onOpenChange }: RemindSheetProps) {
    const close = () => onOpenChange(false);
    useHardwareBack(open, close);

    return (
        <BottomSheet
            open={open}
            onOpenChange={onOpenChange}
            title="Remind Me"
            subtitle={`${target.name} · ${formatReminderDay(target.startsAt)}`}
            className="gap-4"
        >
            <RemindForm target={target} onClose={close} />
        </BottomSheet>
    );
}
