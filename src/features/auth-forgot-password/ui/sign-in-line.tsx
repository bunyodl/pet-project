import { Link } from 'expo-router';
import { View } from 'react-native';

import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

export function SignInLine() {
    return (
        <View className="flex-row flex-wrap items-center justify-center">
            <Text className="text-secondary text-sm leading-[20px] font-normal tracking-[0.28px]">
                Already have an account?{' '}
            </Text>
            <Link href="/sign-in" replace asChild>
                <Button
                    variant="link"
                    className="h-auto p-0"
                    textClassName="font-semibold"
                >
                    Sign In
                </Button>
            </Link>
        </View>
    );
}
