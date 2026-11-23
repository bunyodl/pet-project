import { useState } from 'react';
import { View } from 'react-native';

import type { EventReminder } from '@/shared/api/mock/event-reminders/event-reminder';
import { DEFAULT_SEND_RESULTS } from '@/shared/api/mock/event-reminders/event-reminder-data';
import { Button } from '@/shared/ui/button';
import { OptionCard, OptionCardGroup } from '@/shared/ui/option-card';
import { Switch } from '@/shared/ui/switch';

import { formatReminderClock } from '../lib/format-reminder-time';
import type { OfferedReminder } from '../lib/get-reminder-options';
import { pickInitialLead } from '../lib/pick-initial-lead';
import type { ReminderChoice } from '../model/hooks/use-event-reminder';

type RemindChoicesProps = {
    options: OfferedReminder[];
    reminder: EventReminder | null;
    onSubmit: (choice: ReminderChoice) => void;
    onTurnOff: () => void;
};

export function RemindChoices({
    options,
    reminder,
    onSubmit,
    onTurnOff,
}: RemindChoicesProps) {
    const [lead, setLead] = useState(() =>
        pickInitialLead(options, reminder?.lead),
    );
    const [sendResults, setSendResults] = useState(
        reminder?.sendResults ?? DEFAULT_SEND_RESULTS,
    );

    if (lead === null) return null;

    return (
        <View className="gap-3.5">
            <OptionCardGroup aria-label="When">
                {options.map(option => (
                    <OptionCard
                        key={option.lead}
                        title={option.title}
                        subtitle={formatReminderClock(option.fireAt)}
                        selected={option.lead === lead}
                        onSelect={() => setLead(option.lead)}
                    />
                ))}
            </OptionCardGroup>
            <Switch
                checked={sendResults}
                onCheckedChange={setSendResults}
                label="Also send the results"
                caption="One message when the main event ends"
            />
            <Button size="cta" onPress={() => onSubmit({ lead, sendResults })}>
                {reminder ? 'Update Reminder' : 'Set Reminder'}
            </Button>
            {reminder ? (
                <Button
                    variant="ghost"
                    shape="pill"
                    className="h-11"
                    textClassName="text-loss"
                    onPress={onTurnOff}
                >
                    Turn Off Reminder
                </Button>
            ) : null}
        </View>
    );
}
