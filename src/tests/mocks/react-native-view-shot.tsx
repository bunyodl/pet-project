import type { ReactNode } from 'react';
import { View } from 'react-native';

export const CAPTURED_URI = 'file:///mock/capture.png';

export const captureRef = jest.fn(async () => CAPTURED_URI);
export const captureScreen = jest.fn(async () => CAPTURED_URI);
export const releaseCapture = jest.fn();

export default function ViewShot({ children }: { children?: ReactNode }) {
    return <View>{children}</View>;
}
