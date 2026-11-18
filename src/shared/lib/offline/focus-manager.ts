import { focusManager } from '@tanstack/react-query';
import { AppState, Platform } from 'react-native';

// On the web preview TanStack's own window listener already does this.
export function startFocusManager(): () => void {
    if (Platform.OS === 'web') {
        return () => {};
    }
    const subscription = AppState.addEventListener('change', status =>
        focusManager.setFocused(status === 'active'),
    );
    return () => subscription.remove();
}
