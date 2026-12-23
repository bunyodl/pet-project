import { useRouter } from 'expo-router';
import { type ComponentRef, useRef } from 'react';
import type { View } from 'react-native';

import { PredictSheet, usePredictSheet } from '@/features/predict-pick';
import { usePredictionSettings } from '@/features/prediction-settings';

import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';

import type { CountdownStage } from '../lib/get-countdown-stage';
import { useFirstUnpickedBout } from '../model/hooks/use-first-unpicked-bout';

interface FeaturedCtaProps {
    slug: string;
    stage: CountdownStage;
    canPick: boolean;
}

function getCta(stage: CountdownStage, canPick: boolean) {
    if (stage === 'live') {
        return { label: 'Follow It Live', variant: 'white' } as const;
    }
    if (stage === 'soon' && canPick) {
        return { label: 'Make Your Picks', variant: 'white' } as const;
    }
    return { label: 'View Event', variant: 'white' } as const;
}

export function FeaturedCta({ slug, stage, canPick }: FeaturedCtaProps) {
    const router = useRouter();
    const predictSheet = usePredictSheet();
    const openerRef = useRef<ComponentRef<typeof View>>(null);
    const { settings } = usePredictionSettings();
    const { label, variant } = getCta(stage, canPick);
    const fightId = useFirstUnpickedBout(slug, stage === 'soon' && canPick);

    return (
        <>
            <Button
                ref={openerRef}
                variant={variant}
                size="xl"
                onPress={() =>
                    fightId === null
                        ? router.push(routes.event(slug))
                        : predictSheet.open({ fightId, opener: openerRef })
                }
            >
                {label}
            </Button>
            <PredictSheet {...predictSheet.sheetProps} settings={settings} />
        </>
    );
}
