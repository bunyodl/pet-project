import { Image } from 'expo-image';
import { type ReactNode, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { AboutMission } from '@/shared/assets/svg/about-mission';
import { AboutRocket } from '@/shared/assets/svg/about-rocket';
import { AccountSettingsIcon } from '@/shared/assets/svg/account-settings-icon';
import { AttendEventIcon } from '@/shared/assets/svg/attend-event-icon';
import { BlankCommunityAvatar } from '@/shared/assets/svg/blank-community-avatar';
import { GrapplingIcon } from '@/shared/assets/svg/grappling-icon';
import { GreyballLogo } from '@/shared/assets/svg/greyball-logo';
import { GreyballMark } from '@/shared/assets/svg/greyball-mark';
import { GreyballWhite } from '@/shared/assets/svg/greyball-white';
import { HeroBackgroundDecorArt } from '@/shared/assets/svg/hero-background-decor-art';
import { InsightsInfoIcon } from '@/shared/assets/svg/insights-info-icon';
import { PencilIcon } from '@/shared/assets/svg/pencil-icon';
import { PlaceholderImage } from '@/shared/assets/svg/placeholder-image';
import { PlaceholderLogo } from '@/shared/assets/svg/placeholder-logo';
import { SocialFacebook } from '@/shared/assets/svg/social-facebook';
import { SocialInstagram } from '@/shared/assets/svg/social-instagram';
import { SocialTickets } from '@/shared/assets/svg/social-tickets';
import { SocialTiktok } from '@/shared/assets/svg/social-tiktok';
import { SocialWebsite } from '@/shared/assets/svg/social-website';
import { SocialX } from '@/shared/assets/svg/social-x';
import { SocialYoutube } from '@/shared/assets/svg/social-youtube';
import { StatsToConsiderIcon } from '@/shared/assets/svg/stats-to-consider-icon';
import { StrikingIcon } from '@/shared/assets/svg/striking-icon';
import { TierBeginner } from '@/shared/assets/svg/tier-beginner';
import { TierChallenger } from '@/shared/assets/svg/tier-challenger';
import { TierChampion } from '@/shared/assets/svg/tier-champion';
import { TierContender } from '@/shared/assets/svg/tier-contender';
import { TierHallOfFamer } from '@/shared/assets/svg/tier-hall-of-famer';
import { TierProspect } from '@/shared/assets/svg/tier-prospect';
import { TitleBeltIcon } from '@/shared/assets/svg/title-belt-icon';
import type { SvgAsset } from '@/shared/assets/svg/types';
import { WatchStreamIcon } from '@/shared/assets/svg/watch-stream-icon';
import { YourPredictionsIcon } from '@/shared/assets/svg/your-predictions-icon';
import { CountryFlag } from '@/shared/ui/country-flag';
import { HeroBackgroundDecor } from '@/shared/ui/hero-background-decor';
import {
    AthletesIcon,
    CoachesIcon,
    DesktopIcon,
    EventOrganizersIcon,
    GoogleIcon,
    MiscellaneousIcon,
} from '@/shared/ui/icons';
import { EmptyPicksIcon } from '@/shared/ui/icons/empty-picks-icon';
import { ImageWithBlurryBackground } from '@/shared/ui/image-with-blurry-background';
import { SocialIcon } from '@/shared/ui/social-icon';
import type { SocialIconName } from '@/shared/utils/get-social-icon';

const ASSETS: [string, SvgAsset][] = [
    ['GreyballLogo', GreyballLogo],
    ['GreyballMark', GreyballMark],
    ['AboutMission', AboutMission],
    ['AboutRocket', AboutRocket],
    ['PlaceholderLogo', PlaceholderLogo],
    ['TierBeginner', TierBeginner],
    ['TierProspect', TierProspect],
    ['TierContender', TierContender],
    ['TierChallenger', TierChallenger],
    ['TierChampion', TierChampion],
    ['TierHallOfFamer', TierHallOfFamer],
    ['SocialFacebook', SocialFacebook],
    ['SocialInstagram', SocialInstagram],
    ['SocialTiktok', SocialTiktok],
    ['SocialX', SocialX],
    ['SocialYoutube', SocialYoutube],
    ['SocialTickets', SocialTickets],
    ['SocialWebsite', SocialWebsite],
    ['AccountSettingsIcon', AccountSettingsIcon],
    ['YourPredictionsIcon', YourPredictionsIcon],
    ['AttendEventIcon', AttendEventIcon],
    ['WatchStreamIcon', WatchStreamIcon],
    ['TitleBeltIcon', TitleBeltIcon],
    ['PencilIcon', PencilIcon],
    ['GrapplingIcon', GrapplingIcon],
    ['StrikingIcon', StrikingIcon],
    ['StatsToConsiderIcon', StatsToConsiderIcon],
    ['InsightsInfoIcon', InsightsInfoIcon],
    ['BlankCommunityAvatar', BlankCommunityAvatar],
];

// Wider than a phone: drawn 340 wide; the caption has the intrinsic size.
const WIDE: [string, string, SvgAsset, boolean][] = [
    ['GreyballWhite', '511x430', GreyballWhite, true],
    ['HeroBackgroundDecorArt', '774x331', HeroBackgroundDecorArt, false],
    ['PlaceholderImage', '1200x1200', PlaceholderImage, false],
];

const ICONS: [string, typeof AthletesIcon][] = [
    ['AthletesIcon', AthletesIcon],
    ['CoachesIcon', CoachesIcon],
    ['DesktopIcon', DesktopIcon],
    ['EventOrganizersIcon', EventOrganizersIcon],
    ['MiscellaneousIcon', MiscellaneousIcon],
    ['GoogleIcon', GoogleIcon],
    ['EmptyPicksIcon', EmptyPicksIcon],
];

const SOCIAL_NAMES: SocialIconName[] = [
    'facebook',
    'instagram',
    'x',
    'youtube',
    'tiktok',
    'tickets',
    'website',
    'placeholder',
];

const AVATARS = [
    require('@/shared/assets/images/community-avatar-1.png'),
    require('@/shared/assets/images/community-avatar-2.png'),
    require('@/shared/assets/images/community-avatar-3.png'),
];

const WIDE_IMAGE = 'https://picsum.photos/seed/greyball-wide/800/400';
const TALL_IMAGE = 'https://picsum.photos/seed/greyball-tall/400/800';
const FLAG =
    'https://cdnjs.cloudflare.com/ajax/libs/flag-icons/7.5.0/flags/4x3';

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-2">
            <Text className="text-foreground text-lg font-semibold">
                {title}
            </Text>
            {children}
        </View>
    );
}

function Caption({ label }: { label: string }) {
    return <Text className="text-tone-5 text-xs font-normal">{label}</Text>;
}

function Cell({ label, children }: { label: string; children: ReactNode }) {
    return (
        <View className="items-start gap-1">
            {children}
            <Caption label={label} />
        </View>
    );
}

function MeasuredLogo({ height }: { height: number }) {
    const [width, setWidth] = useState<number>();
    return (
        <Cell label={`GreyballLogo height ${height}: width ${width}`}>
            <View onLayout={event => setWidth(event.nativeEvent.layout.width)}>
                <GreyballLogo height={height} />
            </View>
        </Cell>
    );
}

export default function AssetsScreen() {
    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 px-4 pt-safe pb-12"
        >
            <Section title="Wide assets (drawn 340 wide)">
                {WIDE.map(([name, size, Asset, dark]) => (
                    <Cell key={name} label={`${name}, intrinsic ${size}`}>
                        <View className={dark ? 'bg-foreground' : ''}>
                            <Asset width={340} />
                        </View>
                    </Cell>
                ))}
            </Section>
            <Section title="Shell logos">
                <MeasuredLogo height={22} />
                <MeasuredLogo height={21} />
                <View className="flex-row gap-4">
                    <Cell label="GreyballMark 100%">
                        <View className="size-6 items-center justify-center">
                            <GreyballMark />
                        </View>
                    </Cell>
                    <Cell label="GreyballMark 60%">
                        <View className="size-6 items-center justify-center opacity-60">
                            <GreyballMark />
                        </View>
                    </Cell>
                </View>
            </Section>
            <Section title="Assets (intrinsic size)">
                <View className="flex-row flex-wrap gap-4">
                    {ASSETS.map(([name, Asset]) => (
                        <Cell key={name} label={name}>
                            <Asset />
                        </Cell>
                    ))}
                </View>
            </Section>
            <Section title="Icons (size 26, color)">
                <View className="flex-row flex-wrap gap-4">
                    {ICONS.map(([name, Icon]) => (
                        <Cell key={name} label={name}>
                            <Icon size={26} color="red" />
                        </Cell>
                    ))}
                </View>
            </Section>
            <Section title="SocialIcon">
                <View className="flex-row flex-wrap gap-4">
                    {SOCIAL_NAMES.map(name => (
                        <Cell key={name} label={name}>
                            <SocialIcon name={name} />
                        </Cell>
                    ))}
                </View>
            </Section>
            <Section title="Community avatars (21px)">
                <View className="flex-row gap-4">
                    {AVATARS.map(source => (
                        <Image
                            key={source}
                            source={source}
                            className="size-[21px] rounded-full"
                        />
                    ))}
                </View>
            </Section>
            <Section title="ImageWithBlurryBackground">
                <View className="flex-row gap-3">
                    <ImageWithBlurryBackground
                        src={WIDE_IMAGE}
                        alt="Wide"
                        containerClassName="flex-1"
                    />
                    <ImageWithBlurryBackground
                        src={TALL_IMAGE}
                        alt="Tall"
                        containerClassName="flex-1"
                    />
                    <ImageWithBlurryBackground
                        src={null}
                        alt="Missing"
                        containerClassName="flex-1"
                    />
                </View>
            </Section>
            <Section title="CountryFlag 24x18">
                <View className="flex-row gap-3">
                    <CountryFlag
                        src={`${FLAG}/us.svg`}
                        alt="United States"
                        className="h-[18px] w-6"
                    />
                    <CountryFlag
                        src={`${FLAG}/it.svg`}
                        alt="Italy"
                        className="h-[18px] w-6"
                    />
                </View>
            </Section>
            <Section title="HeroBackgroundDecor">
                <View className="h-40 justify-center">
                    <HeroBackgroundDecor />
                    <Text className="text-foreground text-center text-2xl font-bold">
                        Heading over the decor
                    </Text>
                </View>
            </Section>
        </ScrollView>
    );
}
