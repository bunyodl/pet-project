import type { FocusTarget } from '@/shared/ui/overlay-layer';
import { Pill } from '@/shared/ui/pill';

interface BoutPredictButtonProps {
    label: string;
    onPress?: () => void;
    outline?: boolean;
    ref?: FocusTarget;
}

function BoutPredictButton({ label, onPress, outline, ref }: BoutPredictButtonProps) {
    return (
        <Pill
            ref={ref}
            variant={outline ? 'outline' : 'primary'}
            size={outline ? 'default' : 'lg'}
            onPress={onPress}
            className="w-full"
        >
            {label}
        </Pill>
    );
}

export { BoutPredictButton };
