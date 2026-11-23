import { ScrollView } from 'react-native';

import { SocialSignInGroup } from '@/widgets/social-sign-in';

export default function SocialSignInDemoScreen() {
    return (
        <ScrollView
            className="bg-on-dark flex-1"
            contentContainerClassName="pt-safe gap-8 p-5"
        >
            <SocialSignInGroup
                labelPrefix="Continue with"
                providers={['apple', 'google']}
            />
            <SocialSignInGroup
                labelPrefix="Sign in with"
                providers={['apple', 'google']}
            />
            <SocialSignInGroup
                labelPrefix="Continue with"
                providers={['google']}
            />
        </ScrollView>
    );
}
