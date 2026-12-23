import { useState } from 'react';
import { View } from 'react-native';

import {
    OffscreenShareCard,
    type ScorecardShareData,
    ShareCardPreview,
    useShareImage,
} from '@/features/share-card';

import { Button } from '@/shared/ui/button';
import { Switch } from '@/shared/ui/switch';

import type { ShareFormat } from '../types/share-format.type';
import { FormatTabs } from './format-tabs';
import { ShareCardLayout } from './share-card-layout';

interface ShareCardLoadedProps {
    card: ScorecardShareData;
    onBack: () => void;
}

export function ShareCardLoaded({ card, onBack }: ShareCardLoadedProps) {
    const [format, setFormat] = useState<ShareFormat>('scorecard-story');
    const [withFans, setWithFans] = useState(false);
    const [box, setBox] = useState<{ width: number; height: number }>();
    const data = { ...card, fansAgree: withFans ? card.fansAgree : null };
    const image = useShareImage(format, data);

    return (
        <ShareCardLayout onBack={onBack}>
            <View
                className="my-4 flex-1 items-center justify-center"
                onLayout={({ nativeEvent }) => setBox(nativeEvent.layout)}
            >
                {box ? (
                    <ShareCardPreview
                        card={image.card}
                        maxWidth={box.width}
                        maxHeight={box.height}
                    />
                ) : null}
            </View>
            <FormatTabs value={format} onChange={setFormat} />
            {card.fansAgree === null ? null : (
                <Switch
                    label="Show fan agreement"
                    checked={withFans}
                    onCheckedChange={setWithFans}
                    className="mt-3"
                />
            )}
            <Button
                size="cta"
                className="mt-4"
                aria-label="Share scorecard image"
                loading={image.sharing}
                onPress={() => void image.share()}
            >
                Share
            </Button>
            <OffscreenShareCard image={image} />
        </ShareCardLayout>
    );
}
