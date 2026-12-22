import { usePushNotifications } from '@/features/push-notifications/model/hooks/use-push-notifications';

export function PushNotificationsHost() {
    usePushNotifications();
    return null;
}
