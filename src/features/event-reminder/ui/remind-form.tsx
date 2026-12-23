import { useState } from 'react';

import { getReminderOptions } from '../lib/get-reminder-options';
import type { ReminderTarget } from '../model/hooks/use-event-reminder';
import { useEventReminder } from '../model/hooks/use-event-reminder';
import { useNotificationPermission } from '../model/hooks/use-notification-permission';
import { NotificationsOffNotice } from './notifications-off-notice';
import { RemindChoices } from './remind-choices';

interface RemindFormProps {
    target: ReminderTarget;
    onClose: () => void;
    onTurnOnNotifications: () => void;
}

export function RemindForm({ target, onClose, onTurnOnNotifications }: RemindFormProps) {
    const { granted, checking } = useNotificationPermission();
    const { reminder, setReminder, removeReminder } = useEventReminder(target);
    const [options] = useState(() => getReminderOptions(target.startsAt, Date.now()));

    if (checking) {
        return null;
    }
    if (!granted) {
        return <NotificationsOffNotice onLeave={onTurnOnNotifications} />;
    }

    return (
        <RemindChoices
            options={options}
            reminder={reminder}
            onSubmit={choice => {
                onClose();
                void setReminder(choice);
            }}
            onTurnOff={() => {
                onClose();
                void removeReminder();
            }}
        />
    );
}
