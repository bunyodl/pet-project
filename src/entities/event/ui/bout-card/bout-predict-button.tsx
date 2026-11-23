import { Pill } from '@/shared/ui/pill';

type BoutPredictButtonProps = {
    label: string;
    onPress?: () => void;
    outline?: boolean;
};

function BoutPredictButton({
    label,
    onPress,
    outline,
}: BoutPredictButtonProps) {
    return (
        <Pill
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
