import { useRouter } from 'expo-router';
import Share from 'lucide-react-native/icons/share';

import { routes } from '@/shared/config/routes';
import { useFeature } from '@/shared/hooks/use-feature';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';

interface ShareMyCardButtonProps {
    fightId: number;
    className?: string;
}

export function ShareMyCardButton({ fightId, className }: ShareMyCardButtonProps) {
    const router = useRouter();
    const { enabled } = useFeature('shareCards');

    if (!enabled) {
        return null;
    }

    return (
        <Button
            size="cta"
            className={className}
            onPress={() => router.push(routes.share(String(fightId)))}
        >
            <Icon as={Share} />
            Share My Card
        </Button>
    );
}
