import { usePushNotifications } from '@/features/push-notifications/model/hooks/use-push-notifications';

import type { PredictionSettings } from '@/shared/api/mock/prediction-settings/prediction-settings';

type PushNotificationsHostProps = {
    predictionSettings: PredictionSettings;
};

export function PushNotificationsHost({
    predictionSettings,
}: PushNotificationsHostProps) {
    usePushNotifications(predictionSettings);
    return null;
}
