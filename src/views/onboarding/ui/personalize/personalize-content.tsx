import CircleAlert from 'lucide-react-native/icons/circle-alert';
import { View } from 'react-native';

import { usePersonalizeOptions } from '@/views/onboarding/model/hooks/use-personalize-options';
import { useSavedFavourites } from '@/views/onboarding/model/hooks/use-saved-favourites';
import { PersonalizeForm } from '@/views/onboarding/ui/personalize/personalize-form';
import { PersonalizeSkeleton } from '@/views/onboarding/ui/personalize/personalize-skeleton';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

export function PersonalizeContent() {
    const options = usePersonalizeOptions();
    const saved = useSavedFavourites();

    if (options.data && saved.data !== undefined) {
        return (
            <PersonalizeForm
                options={options.data}
                initial={saved.data ?? options.data.preselected}
            />
        );
    }
    if (!options.isError) {
        return <PersonalizeSkeleton />;
    }
    return (
        <View className="flex-1 justify-center">
            <EmptyState
                tone="error"
                icon={CircleAlert}
                title="Something Went Wrong"
                message="This didn't load. Give it a moment, then try again."
            >
                <Button onPress={() => options.refetch()}>Try Again</Button>
            </EmptyState>
        </View>
    );
}
