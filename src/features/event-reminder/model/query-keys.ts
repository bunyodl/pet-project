export const eventReminderKeys = {
    all: ['event-reminders'] as const,
    scope: (scope: string) => [...eventReminderKeys.all, scope] as const,
    permission: () => [...eventReminderKeys.all, 'permission'] as const,
} as const;
