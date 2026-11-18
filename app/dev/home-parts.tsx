// Home intro and services slider (GM-114) until the Home view is assembled
// on its route (GM-114b).
import { ScrollView } from 'react-native';

import { HomeIntro } from '@/widgets/home-intro';

import { Services } from '@/features/view-services';

export default function HomePartsScreen() {
    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="pt-safe pb-safe"
        >
            <HomeIntro />
            <Services />
        </ScrollView>
    );
}
