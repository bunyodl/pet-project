import { StatusBar } from 'expo-status-bar';
import { CircleAlert } from 'lucide-react-native';
import { View } from 'react-native';

import { usePersonalizeOptions } from '@/views/onboarding/model/hooks/use-personalize-options';
import { useSavedFavourites } from '@/views/onboarding/model/hooks/use-saved-favourites';
import { PersonalizeForm } from '@/views/onboarding/ui/personalize/personalize-form';
import { PersonalizeSkeleton } from '@/views/onboarding/ui/personalize/personalize-skeleton';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { ScreenEnter } from '@/shared/ui/screen-enter';

export function PersonalizeView() {
    const options = usePersonalizeOptions();
    const saved = useSavedFavourites();

    return (
        <View className="bg-background flex-1">
            <StatusBar style="dark" />
            <ScreenEnter>
                {options.data && saved.data !== undefined ? (
                    <PersonalizeForm
                        options={options.data}
                        initial={saved.data ?? options.data.preselected}
                    />
                ) : options.isError ? (
                    <View className="flex-1 justify-center">
                        <EmptyState
                            tone="error"
                            icon={CircleAlert}
                            title="Something Went Wrong"
                            message="We could not load this right now. Try again in a moment."
                        >
                            <Button onPress={() => options.refetch()}>
                                Try Again
                            </Button>
                        </EmptyState>
                    </View>
                ) : (
                    <PersonalizeSkeleton />
                )}
            </ScreenEnter>
        </View>
    );
}
