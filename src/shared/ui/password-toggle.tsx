import Eye from 'lucide-react-native/icons/eye';
import EyeOff from 'lucide-react-native/icons/eye-off';

import { IconButton } from '@/shared/ui/icon-button';

interface PasswordToggleProps {
    shown: boolean;
    onToggle: () => void;
}

function PasswordToggle({ shown, onToggle }: PasswordToggleProps) {
    return (
        <IconButton
            icon={shown ? EyeOff : Eye}
            label={shown ? 'Hide password' : 'Show password'}
            onPress={onToggle}
            className="absolute top-1 right-1 border-0 bg-transparent active:bg-transparent"
        />
    );
}

export type { PasswordToggleProps };
export { PasswordToggle };
