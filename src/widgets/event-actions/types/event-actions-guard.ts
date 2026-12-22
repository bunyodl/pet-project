export type EventActionsGuard = (
    intent: { kind: 'save-event'; eventName: string } | { kind: 'remind' },
    action: () => unknown,
) => void;
