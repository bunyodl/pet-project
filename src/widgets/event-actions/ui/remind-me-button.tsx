import Bell from 'lucide-react-native/icons/bell';
import { type ComponentRef, useRef, useState } from 'react';
import type { View } from 'react-native';
import { useCSSVariable } from 'uniwind';

import {
    getLeadOption,
    type ReminderTarget,
    RemindSheet,
    useEventReminder,
} from '@/features/event-reminder';

import { cn } from '@/shared/lib/class-names/cn';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';

import type { EventActionsGuard } from '../types/event-actions-guard';

interface RemindMeButtonProps {
    target: ReminderTarget;
    guard: EventActionsGuard;
}

export function RemindMeButton({ target, guard }: RemindMeButtonProps) {
    const [open, setOpen] = useState(false);
    const openerRef = useRef<ComponentRef<typeof View>>(null);
    const { reminder } = useEventReminder(target);
    const tint = useCSSVariable('--color-primary-text');
    const fill = reminder && typeof tint === 'string' ? tint : undefined;

    return (
        <>
            <Button
                ref={openerRef}
                variant={reminder ? 'ghost' : 'outline'}
                size="xl"
                shape="default"
                hasIcon
                className={cn('rounded-lg', reminder && 'bg-primary-wash')}
                aria-label={
                    reminder
                        ? `Reminder on, ${getLeadOption(reminder.lead).title.toLowerCase()}. Change reminder`
                        : 'Remind me about this event'
                }
                onPress={() => guard({ kind: 'remind' }, () => setOpen(true), openerRef)}
            >
                <Icon as={Bell} className="size-4.5" {...(fill ? { fill, color: fill } : {})} />
                {reminder
                    ? `Reminder On · ${getLeadOption(reminder.lead).shortTitle}`
                    : 'Remind Me'}
            </Button>
            <RemindSheet
                target={target}
                open={open}
                onOpenChange={setOpen}
                returnFocusRef={openerRef}
            />
        </>
    );
}
