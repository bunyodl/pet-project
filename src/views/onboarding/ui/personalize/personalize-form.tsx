import { ScrollView, View } from 'react-native';

import type { Favourites } from '@/views/onboarding/lib/favourites-storage';
import { useFavouritesSelection } from '@/views/onboarding/model/hooks/use-favourites-selection';
import { useFinishPersonalize } from '@/views/onboarding/model/hooks/use-finish-personalize';
import { ContinueBar } from '@/views/onboarding/ui/personalize/continue-bar';
import { FightersSection } from '@/views/onboarding/ui/personalize/fighters-section';
import { OrganizationsSection } from '@/views/onboarding/ui/personalize/organizations-section';
import { PersonalizeHeader } from '@/views/onboarding/ui/personalize/personalize-header';
import { PersonalizeIntro } from '@/views/onboarding/ui/personalize/personalize-intro';
import { SportsSection } from '@/views/onboarding/ui/personalize/sports-section';

import type { PersonalizeOptions } from '@/shared/api/mock/personalize/personalize';

interface PersonalizeFormProps {
    options: PersonalizeOptions;
    initial: Favourites;
}

export function PersonalizeForm({ options, initial }: PersonalizeFormProps) {
    const { favourites, toggle } = useFavouritesSelection(initial);
    const { finish, saving } = useFinishPersonalize();

    return (
        <View className="flex-1">
            <PersonalizeHeader />
            <ScrollView contentContainerClassName="gap-7 px-4 pt-1 pb-6">
                <PersonalizeIntro />
                <SportsSection
                    sports={options.sports}
                    selected={favourites.sports}
                    onToggle={id => toggle('sports', id)}
                />
                <OrganizationsSection
                    organizations={options.organizations}
                    selected={favourites.organizations}
                    onToggle={id => toggle('organizations', id)}
                />
                <FightersSection
                    fighters={options.fighters}
                    selected={favourites.fighters}
                    onToggle={id => toggle('fighters', id)}
                />
            </ScrollView>
            <ContinueBar
                favourites={favourites}
                saving={saving}
                onContinue={() => finish(favourites)}
            />
        </View>
    );
}
