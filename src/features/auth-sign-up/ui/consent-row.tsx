import { View } from 'react-native';

import { openLink } from '@/shared/lib/open-link';
import { Button } from '@/shared/ui/button';
import { Checkbox } from '@/shared/ui/checkbox';

import { PRIVACY_URL, TERMS_URL } from '../config/legal-links';

type ConsentRowProps = {
    agreed: boolean;
    onAgreedChange: (agreed: boolean) => void;
};

export function ConsentRow({ agreed, onAgreedChange }: ConsentRowProps) {
    return (
        <View>
            <Checkbox
                checked={agreed}
                onCheckedChange={onAgreedChange}
                label="I agree to the Terms of Service and Privacy Policy."
            />
            <View className="flex-row gap-5 pl-9">
                <Button
                    variant="link"
                    className="h-11 px-0"
                    textClassName="text-primary-text text-body-sm font-semibold"
                    onPress={() => void openLink(TERMS_URL)}
                >
                    Terms of Service
                </Button>
                <Button
                    variant="link"
                    className="h-11 px-0"
                    textClassName="text-primary-text text-body-sm font-semibold"
                    onPress={() => void openLink(PRIVACY_URL)}
                >
                    Privacy Policy
                </Button>
            </View>
        </View>
    );
}
