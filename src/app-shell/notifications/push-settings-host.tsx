import { usePredictionSettings } from '@/features/prediction-settings';
import { PushNotificationsHost } from '@/features/push-notifications';

export function PushSettingsHost() {
    const { settings } = usePredictionSettings();
    return <PushNotificationsHost predictionSettings={settings} />;
}
