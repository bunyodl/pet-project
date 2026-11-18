import { ScrollView } from 'react-native';

import {
    AboutUsCTA,
    AboutUsHero,
    AboutUsMissionJourney,
} from '@/widgets/about';

export function AboutUsPage() {
    return (
        <ScrollView aria-label="About Greyball" className="bg-background">
            <AboutUsHero />
            <AboutUsMissionJourney />
            <AboutUsCTA />
        </ScrollView>
    );
}
