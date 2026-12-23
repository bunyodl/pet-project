import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { FighterCardCopyContext, PredictSheet, RiskRowContext } from '@/features/predict-pick';
import { usePredictionSettings } from '@/features/prediction-settings';
import { PenaltyRiskRow } from '@/features/xp-penalties';

import { useGetEventDetails } from '@/entities/event';
import { type PredictionTier, useGetUserPredictionProfile } from '@/entities/prediction';

import { routes } from '@/shared/config/routes';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { PickBackdrop } from './pick-backdrop';
import { PickUnavailable } from './pick-unavailable';

interface PenaltyPickViewProps {
    eventSlug: string | undefined;
    fightId: number | undefined;
    tier?: PredictionTier;
}

export function PenaltyPickView({ eventSlug, fightId, tier }: PenaltyPickViewProps) {
    const router = useRouter();
    const details = useGetEventDetails(eventSlug ?? '');
    const profile = useGetUserPredictionProfile();
    const { settings } = usePredictionSettings();
    const [openId, setOpenId] = useState(fightId ?? null);
    const riskTier = tier ?? profile.data?.profile.tier;
    const close = () => (router.canGoBack() ? router.back() : router.replace(routes.predictions));

    if (!eventSlug || fightId === undefined) {
        return (
            <ScreenEnter>
                <PickUnavailable />
            </ScreenEnter>
        );
    }

    return (
        <ScreenEnter>
            <View className="bg-background flex-1">
                <PickBackdrop title={details.data?.event.name ?? ''} />
            </View>
            <FighterCardCopyContext value="penalty">
                <RiskRowContext
                    value={riskTier ? pick => <PenaltyRiskRow tier={riskTier} {...pick} /> : null}
                >
                    <PredictSheet
                        fightId={details.data ? openId : null}
                        onFightChange={setOpenId}
                        onClose={close}
                        settings={settings}
                    />
                </RiskRowContext>
            </FighterCardCopyContext>
        </ScreenEnter>
    );
}
