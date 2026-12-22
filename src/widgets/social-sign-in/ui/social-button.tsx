import { useCSSVariable } from 'uniwind';

import { Button } from '@/shared/ui/button';
import { GoogleIcon } from '@/shared/ui/icons/google-icon';
import { Text } from '@/shared/ui/text';

import {
    GOOGLE_LABEL_COLOR,
    MARK_SIZE,
    PROVIDER_NAMES,
    type SocialLabelPrefix,
    type SocialProvider,
} from '../config/providers';
import { AppleIcon } from './apple-icon';

type SocialButtonProps = {
    provider: SocialProvider;
    labelPrefix: SocialLabelPrefix;
    loading: boolean;
    disabled: boolean;
    onPress: () => void;
};

export function SocialButton({
    provider,
    labelPrefix,
    loading,
    disabled,
    onPress,
}: SocialButtonProps) {
    const onDark = useCSSVariable('--color-on-dark');
    const isApple = provider === 'apple';

    return (
        <Button
            variant={isApple ? 'ink' : 'outline'}
            shape="default"
            className={
                isApple
                    ? 'gap-2.5 rounded-lg bg-black active:bg-black/85'
                    : 'border-control-off gap-2.5 rounded-lg'
            }
            textClassName="font-medium"
            loading={loading}
            disabled={disabled}
            onPress={onPress}
        >
            {isApple ? (
                <AppleIcon
                    size={MARK_SIZE}
                    color={typeof onDark === 'string' ? onDark : undefined}
                />
            ) : (
                <GoogleIcon size={MARK_SIZE} />
            )}
            <Text
                numberOfLines={1}
                style={isApple ? undefined : { color: GOOGLE_LABEL_COLOR }}
            >
                {`${labelPrefix} ${PROVIDER_NAMES[provider]}`}
            </Text>
        </Button>
    );
}
