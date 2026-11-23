import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import { signInHref } from '@/shared/lib/session/sign-in-href';
import { Text } from '@/shared/ui/text';

export function MemberSignInLink({ redirect }: { redirect: string }) {
    return (
        <Link href={signInHref(redirect)} asChild>
            <Pressable
                role="link"
                className="min-h-11 items-center justify-center"
            >
                <Text className="text-body text-text-secondary">
                    Already a member?&nbsp;
                    <Text className="text-primary font-semibold">Sign In</Text>
                </Text>
            </Pressable>
        </Link>
    );
}
