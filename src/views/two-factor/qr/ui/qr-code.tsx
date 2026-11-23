import { View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

import { buildQrPath } from '@/views/two-factor/qr/lib/build-qr-path';

import { Logo } from '@/shared/ui/logo';

const CODE_SIZE = 200;
const QUIET_ZONE = 2;
const LOGO_HEIGHT = 29;

type QrCodeProps = { value: string };

export function QrCode({ value }: QrCodeProps) {
    const ink = String(useCSSVariable('--color-ink'));
    const paper = String(useCSSVariable('--color-background'));
    const { path, size } = buildQrPath(value);
    const extent = size + QUIET_ZONE * 2;

    return (
        <View
            role="img"
            aria-label="QR code for Greyball setup"
            className="border-border bg-background self-center rounded-2xl border p-4"
        >
            <Svg
                width={CODE_SIZE}
                height={CODE_SIZE}
                viewBox={`${-QUIET_ZONE} ${-QUIET_ZONE} ${extent} ${extent}`}
            >
                <Rect
                    x={-QUIET_ZONE}
                    y={-QUIET_ZONE}
                    width={extent}
                    height={extent}
                    fill={paper}
                />
                <Path d={path} fill={ink} />
            </Svg>
            <View
                pointerEvents="none"
                className="absolute inset-0 items-center justify-center"
            >
                <View className="bg-background w-11 items-center rounded-[8px] p-1">
                    <Logo variant="g" height={LOGO_HEIGHT} />
                </View>
            </View>
        </View>
    );
}
