import { Link } from 'expo-router';
import { View } from 'react-native';

import { GreyballWhite } from '@/shared/assets/svg/greyball-white';
import { Button } from '@/shared/ui/button';
import { Typography } from '@/shared/ui/typography-comp';

export function AboutUsCTA() {
    return (
        <View aria-label="Contact us" className="px-6 py-12">
            <View className="bg-surface relative overflow-hidden rounded-tl-[24px] rounded-tr-[4px] rounded-br-[24px] rounded-bl-[4px] p-8">
                <View
                    aria-hidden
                    pointerEvents="none"
                    className="absolute right-0 bottom-0 h-[250px] w-full max-w-[250px]"
                >
                    <GreyballWhite
                        width={250}
                        height={250}
                        preserveAspectRatio="xMaxYMax meet"
                    />
                </View>

                <View className="gap-6">
                    <View className="gap-6">
                        <Typography
                            as="h2"
                            variant="h1"
                            className="text-left text-xl leading-[1.4]"
                        >
                            Contact us for inquiries, partnerships, or to share
                            your feedback
                        </Typography>
                        <Typography
                            as="p"
                            className="font-manrope text-sm leading-[1.6]"
                        >
                            Connect with us on social media to stay updated on
                            the latest in combat sports
                        </Typography>
                    </View>
                    <View className="items-start">
                        <Link href="/contact" asChild>
                            <Button
                                variant="secondary"
                                shape="greyball"
                                size="xl"
                            >
                                Contact Us
                            </Button>
                        </Link>
                    </View>
                </View>
            </View>
        </View>
    );
}
