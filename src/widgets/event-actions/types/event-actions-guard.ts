import type { FocusTarget } from '@/shared/ui/overlay-layer';

export type EventActionsGuard = (
    intent: { kind: 'save-event'; eventName: string } | { kind: 'remind' },
    action: () => unknown,
    opener?: FocusTarget,
) => void;
