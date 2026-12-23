import { AccessibilityInfo } from 'react-native';

let screenReaderOn = false;

export function subscribeScreenReader(onChange: () => void): () => void {
    let active = true;
    const update = (enabled: boolean) => {
        screenReaderOn = enabled;
        if (active) {
            onChange();
        }
    };
    const subscription = AccessibilityInfo.addEventListener('screenReaderChanged', update);
    void AccessibilityInfo.isScreenReaderEnabled().then(update);
    return () => {
        active = false;
        subscription.remove();
    };
}

export const getScreenReaderSnapshot = (): boolean => screenReaderOn;
