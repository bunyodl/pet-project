import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import { openLink } from '@/shared/lib/open-link';
import { Typography } from '@/shared/ui/typography-comp';

function InlineLink({
    onPress,
    children,
}: {
    onPress: () => void;
    children: ReactNode;
}) {
    return (
        <Typography
            as="span"
            role="link"
            className="underline"
            onPress={onPress}
        >
            {children}
        </Typography>
    );
}

export function PrivacyPolicyPage() {
    const router = useRouter();
    return (
        <ScrollView>
            <View className="flex-col gap-10 px-6 pb-10">
                <Typography as="h1">PRIVACY POLICY</Typography>

                <View className="flex flex-col gap-10">
                    <Typography as="p">
                        Greyball Inc (the "Company", "we", "us") operates
                        greyball.com (the "Service"). This Privacy Policy
                        explains what information we collect when you use the
                        Service, how we use and share it, and how you can have
                        it deleted. It applies together with our{' '}
                        <InlineLink onPress={() => router.push('/terms')}>
                            Terms of Use
                        </InlineLink>
                        .
                    </Typography>

                    <View>
                        <Typography as="h2" variant="h3">
                            1. Information we collect
                        </Typography>
                        <View className="mt-4 ml-6 gap-2">
                            <View className="flex-row">
                                <Typography as="span" className="-ml-5 w-4">
                                    •
                                </Typography>
                                <Typography as="span" className="flex-1">
                                    Member account details: email address,
                                    username, password (stored only as a hash)
                                    and profile picture.
                                </Typography>
                            </View>
                            <View className="flex-row">
                                <Typography as="span" className="-ml-5 w-4">
                                    •
                                </Typography>
                                <Typography as="span" className="flex-1">
                                    Google sign-in: if you sign in with Google,
                                    your Google name, email address and profile
                                    picture.
                                </Typography>
                            </View>
                            <View className="flex-row">
                                <Typography as="span" className="-ml-5 w-4">
                                    •
                                </Typography>
                                <Typography as="span" className="flex-1">
                                    Activity: your fight predictions and the
                                    stats we calculate from them.
                                </Typography>
                            </View>
                            <View className="flex-row">
                                <Typography as="span" className="-ml-5 w-4">
                                    •
                                </Typography>
                                <Typography as="span" className="flex-1">
                                    Messages: what you send us through the
                                    contact or support forms.
                                </Typography>
                            </View>
                            <View className="flex-row">
                                <Typography as="span" className="-ml-5 w-4">
                                    •
                                </Typography>
                                <Typography as="span" className="flex-1">
                                    Technical data: IP address, browser type and
                                    usage information, collected through cookies
                                    and similar technologies.
                                </Typography>
                            </View>
                        </View>
                    </View>

                    <View>
                        <Typography as="h2" variant="h3">
                            2. How we use it
                        </Typography>
                        <View className="mt-4 flex flex-col gap-4">
                            <Typography as="p">
                                We use your information to run your Member
                                account, sign you in, record and score your
                                predictions, reply to you, keep the Service
                                secure and improve it.
                            </Typography>
                        </View>
                    </View>

                    <View>
                        <Typography as="h2" variant="h3">
                            3. Google user data
                        </Typography>
                        <View className="mt-4 flex flex-col gap-4">
                            <Typography as="p">
                                Sign in with Google gives us only your name,
                                email address and profile picture. We use them
                                only to sign you in and set up your Greyball
                                profile. We do not access any other data in your
                                Google account.
                            </Typography>
                            <Typography as="p">
                                Greyball's use and transfer of information
                                received from Google APIs adheres to the{' '}
                                <InlineLink
                                    onPress={() =>
                                        openLink(
                                            'https://developers.google.com/terms/api-services-user-data-policy',
                                        )
                                    }
                                >
                                    Google API Services User Data Policy
                                </InlineLink>
                                , including the Limited Use requirements. We do
                                not use Google user data for advertising, sell
                                it, or use it to train AI or machine learning
                                models.
                            </Typography>
                        </View>
                    </View>

                    <View>
                        <Typography as="h2" variant="h3">
                            4. Sharing
                        </Typography>
                        <View className="mt-4 flex flex-col gap-4">
                            <Typography as="p">
                                Other Users can see your username, profile
                                picture and predictions. Otherwise, we share
                                your information only with service providers
                                that help us run the Service (such as hosting,
                                email delivery and analytics), who must protect
                                it and use it only for us, or when the law
                                requires it.
                            </Typography>
                        </View>
                    </View>

                    <View>
                        <Typography as="h2" variant="h3">
                            5. Security
                        </Typography>
                        <View className="mt-4 flex flex-col gap-4">
                            <Typography as="p">
                                We encrypt data in transit with HTTPS, store
                                passwords as one-way hashes, encrypt Google
                                sign-in tokens, and limit access to our systems
                                to people who need it.
                            </Typography>
                        </View>
                    </View>

                    <View>
                        <Typography as="h2" variant="h3">
                            6. Retention and deletion
                        </Typography>
                        <View className="mt-4 flex flex-col gap-4">
                            <Typography as="p">
                                We keep your information until your Member
                                account is deleted. You can request deletion of
                                your Member account, including any Google data,
                                by emailing{' '}
                                <InlineLink
                                    onPress={() =>
                                        openLink('mailto:support@greyball.com')
                                    }
                                >
                                    support@greyball.com
                                </InlineLink>{' '}
                                from the address on your account. You can also
                                remove Greyball's access at any time at{' '}
                                <InlineLink
                                    onPress={() =>
                                        openLink(
                                            'https://myaccount.google.com/connections',
                                        )
                                    }
                                >
                                    myaccount.google.com/connections
                                </InlineLink>
                                .
                            </Typography>
                        </View>
                    </View>

                    <View>
                        <Typography as="h2" variant="h3">
                            7. Children
                        </Typography>
                        <View className="mt-4 flex flex-col gap-4">
                            <Typography as="p">
                                The Service is not for children under 13, and we
                                do not knowingly collect their information.
                            </Typography>
                        </View>
                    </View>

                    <View>
                        <Typography as="h2" variant="h3">
                            8. Changes and contact
                        </Typography>
                        <View className="mt-4 flex flex-col gap-4">
                            <Typography as="p">
                                If we change this policy, we will post the new
                                version here and update the date. Questions:
                                Greyball Inc,{' '}
                                <InlineLink
                                    onPress={() =>
                                        openLink('mailto:support@greyball.com')
                                    }
                                >
                                    support@greyball.com
                                </InlineLink>
                                .
                            </Typography>
                        </View>
                    </View>

                    <Typography as="p">
                        Last updated: November 9, 2026
                    </Typography>
                </View>
            </View>
        </ScrollView>
    );
}
