import { resolveNotificationPath } from '@/features/push-notifications/lib/notification-path';
import type {
    NotificationsPort,
    PushMessage,
    Unsubscribe,
} from '@/features/push-notifications/types/push-notifications.type';

export interface PushListenerHandlers {
    onForeground(message: PushMessage): void;
    onOpen(path: string | null): void;
}

export interface SeenNotifications {
    received: Set<string>;
    opened: Set<string>;
}

export function createSeenNotifications(): SeenNotifications {
    return { received: new Set(), opened: new Set() };
}

function isFirst(seen: Set<string>, id: string): boolean {
    if (seen.has(id)) {
        return false;
    }
    seen.add(id);
    return true;
}

export function startPushListeners(
    port: NotificationsPort,
    handlers: PushListenerHandlers,
    seen: SeenNotifications = createSeenNotifications(),
): Unsubscribe {
    const open = (message: PushMessage) => {
        if (isFirst(seen.opened, message.id)) {
            handlers.onOpen(resolveNotificationPath(message.data));
        }
    };
    const stopReceived = port.addReceivedListener(message => {
        if (isFirst(seen.received, message.id)) {
            handlers.onForeground(message);
        }
    });
    const stopResponse = port.addResponseListener(open);
    const coldStart = port.getLastResponse();
    if (coldStart) {
        open(coldStart);
    }
    return () => {
        stopReceived();
        stopResponse();
    };
}
