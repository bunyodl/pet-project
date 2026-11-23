import { useRouter } from 'expo-router';

import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';

import type { CountdownStage } from '../lib/get-countdown-stage';

type FeaturedCtaProps = {
    slug: string;
    stage: CountdownStage;
    canPick: boolean;
};

function getCta(stage: CountdownStage, canPick: boolean) {
    if (stage === 'live') {
        return { label: 'Follow It Live', variant: 'white' } as const;
    }
    if (stage === 'soon' && canPick) {
        return { label: 'Make Your Picks', variant: 'primary' } as const;
    }
    return { label: 'View Event', variant: 'white' } as const;
}

export function FeaturedCta({ slug, stage, canPick }: FeaturedCtaProps) {
    const router = useRouter();
    const { label, variant } = getCta(stage, canPick);

    return (
        <Button
            variant={variant}
            size="xl"
            onPress={() => router.push(routes.event(slug))}
        >
            {label}
        </Button>
    );
}
