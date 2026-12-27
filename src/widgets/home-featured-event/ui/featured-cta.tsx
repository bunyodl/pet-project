import { useRouter } from 'expo-router';
import { type ComponentRef, useRef } from 'react';
import type { View } from 'react-native';

import { PredictSheet, usePredictSheet } from '@/features/predict-pick';
import { usePredictionSettings } from '@/features/prediction-settings';

import { entityHref } from '@/shared/config/entity-href';
import { Button } from '@/shared/ui/button';

import type { CountdownStage } from '../lib/get-countdown-stage';
import { getFeaturedCta } from '../lib/get-featured-cta';
import { useFirstUnpickedBout } from '../model/hooks/use-first-unpicked-bout';

interface FeaturedCtaProps {
    slug: string;
    stage: CountdownStage;
    canPick: boolean;
}

export function FeaturedCta({ slug, stage, canPick }: FeaturedCtaProps) {
    const router = useRouter();
    const predictSheet = usePredictSheet();
    const openerRef = useRef<ComponentRef<typeof View>>(null);
    const { settings } = usePredictionSettings();
    const { label, variant } = getFeaturedCta(stage, canPick);
    const fightId = useFirstUnpickedBout(slug, stage === 'soon' && canPick);
    const eventHref = entityHref.event(slug);

    if (fightId === null && eventHref === null) {
        return null;
    }

    return (
        <>
            <Button
                ref={openerRef}
                variant={variant}
                size="xl"
                onPress={() => {
                    if (fightId !== null) {
                        predictSheet.open({ fightId, opener: openerRef });
                    } else if (eventHref !== null) {
                        router.push(eventHref);
                    }
                }}
            >
                {label}
            </Button>
            <PredictSheet {...predictSheet.sheetProps} settings={settings} />
        </>
    );
}
