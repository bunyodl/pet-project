import { useRouter } from 'expo-router';

import { routes } from '@/shared/config/routes';
import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

export function NotificationsOffNotice({ onLeave }: { onLeave: () => void }) {
    const router = useRouter();

    return (
        <Banner
            title="Notifications are off for Greyball"
            message="We can't remind you until they're on. It takes one tap."
            action={
                <Button
                    variant="ink"
                    shape="pill"
                    size="lg"
                    className="px-3.5"
                    textClassName="text-body-sm font-semibold"
                    onPress={() => {
                        onLeave();
                        router.push({
                            pathname: routes.notifPrime,
                            params: { from: 'reminder' },
                        });
                    }}
                >
                    Turn On Notifications
                </Button>
            }
        />
    );
}
