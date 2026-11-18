import { View } from 'react-native';

import { AboutMission } from '@/shared/assets/svg/about-mission';
import { AboutRocket } from '@/shared/assets/svg/about-rocket';
import { Typography } from '@/shared/ui/typography-comp';

type FeatureCardProps = {
    icon: React.ReactNode;
    title: string;
    description: string;
};

function FeatureCard({ icon, title, description }: FeatureCardProps) {
    return (
        <View className="gap-4">
            {icon}
            <View className="gap-3">
                <Typography as="h2" variant="h4">
                    {title}
                </Typography>
                <Typography as="p">{description}</Typography>
            </View>
        </View>
    );
}

export function AboutUsMissionJourney() {
    return (
        <View aria-label="Our mission and journey" className="px-6 pb-12">
            <View className="gap-6">
                <FeatureCard
                    icon={
                        <AboutMission
                            width={52}
                            height={52}
                            aria-label="Mission icon - target symbol representing our mission"
                        />
                    }
                    title="Our Mission"
                    description="Our mission is to provide comprehensive, up-to-date, and reliable information on everything related to combat sports - from mixed martial arts to boxing and beyond. We aim to be the primary source for enthusiasts and professionals alike, offering unparalleled insights into upcoming fights, detailed fighter profiles and more.."
                />
                <FeatureCard
                    icon={
                        <AboutRocket
                            width={52}
                            height={52}
                            aria-label="Rocket icon - representing our journey and growth"
                        />
                    }
                    title="Join Us on Our Journey"
                    description="Become a part of our community. Whether you're looking for the latest fight schedules, eager to learn about fighters, or seeking insights about fights, Greyball is your go-to source. We are constantly evolving, implementing the latest technology and fresh ideas to make your experience better."
                />
            </View>
        </View>
    );
}
