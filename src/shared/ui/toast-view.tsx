import { cva, type VariantProps } from 'class-variance-authority';
import { Check, CircleAlert } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon, type IconProps } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

const toastVariants = cva(
    'shadow-toast mx-4 flex-row items-center gap-2.5 rounded-lg px-3.5 py-3',
    {
        variants: {
            tone: { ink: 'bg-ink', loss: 'bg-loss-toast' },
        },
        defaultVariants: { tone: 'ink' },
    },
);

type ToastAction = {
    label: string;
    onPress: () => void;
};

type ToastViewProps = VariantProps<typeof toastVariants> & {
    message: string;
    icon?: IconProps['as'];
    action?: ToastAction;
};

function ToastView({ message, tone, icon, action }: ToastViewProps) {
    const kind = tone ?? 'ink';

    return (
        <View
            role="status"
            accessibilityLiveRegion="polite"
            className={toastVariants({ tone: kind })}
        >
            <Icon
                as={icon ?? (kind === 'loss' ? CircleAlert : Check)}
                strokeWidth={2.2}
                className="text-on-dark size-4.5"
            />
            <Text className="text-body-sm text-on-dark flex-1 leading-[1.35] font-normal">
                {message}
            </Text>
            {action ? (
                <Pressable
                    role="button"
                    hitSlop={{ top: 6, bottom: 6, left: 8, right: 8 }}
                    onPress={action.onPress}
                    className="min-h-8 justify-center"
                >
                    <Text
                        className={cn(
                            'text-body-sm font-bold',
                            kind === 'loss'
                                ? 'text-on-dark underline'
                                : 'text-primary-on-dark',
                        )}
                    >
                        {action.label}
                    </Text>
                </Pressable>
            ) : null}
        </View>
    );
}

export type { ToastAction, ToastViewProps };
export { ToastView };
