import { type Href, useRouter } from 'expo-router';

export function useLeaveAuthFlow(): (redirectTo: string) => void {
    const router = useRouter();

    return (redirectTo: string) => router.dismissTo(redirectTo as Href);
}
