import { PRIVACY_URL, TERMS_URL } from '@/shared/config/site-links';
import { openLink } from '@/shared/lib/open-link';
import { Checkbox } from '@/shared/ui/checkbox';
import { Text } from '@/shared/ui/text';

interface ConsentRowProps {
    agreed: boolean;
    onAgreedChange: (agreed: boolean) => void;
}

export function ConsentRow({ agreed, onAgreedChange }: ConsentRowProps) {
    return (
        <Checkbox
            checked={agreed}
            onCheckedChange={onAgreedChange}
            className="items-start"
            labelClassName="text-body-sm text-text-secondary leading-[1.5] font-normal"
            label={
                <Text>
                    I agree to the{' '}
                    <Text
                        role="link"
                        className="text-primary-text"
                        onPress={() => void openLink(TERMS_URL)}
                    >
                        Terms of Use
                    </Text>{' '}
                    and{' '}
                    <Text
                        role="link"
                        className="text-primary-text"
                        onPress={() => void openLink(PRIVACY_URL)}
                    >
                        Privacy Policy
                    </Text>
                    .
                </Text>
            }
        />
    );
}
