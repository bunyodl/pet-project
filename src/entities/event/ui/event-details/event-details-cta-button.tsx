import { View } from 'react-native';

import type { SvgAsset } from '@/shared/assets/svg/types';
import { getOpenableUrl, openLink } from '@/shared/lib/open-link';
import { Button } from '@/shared/ui/button';
import { TypographyH5 } from '@/shared/ui/typography';

interface EventDetailsCTAButtonProps {
    icon: SvgAsset;
    text: string;
    href?: string | null;
}

export function EventDetailsCTAButton({
    icon: IconAsset,
    text,
    href,
}: EventDetailsCTAButtonProps) {
    // If link is not received (or is not a web link), then we do not show button
    if (!href || !getOpenableUrl(href)) return null;

    return (
        <Button
            variant="muted"
            role="link"
            aria-label={text}
            onPress={() => void openLink(href)}
            className="flex h-auto flex-1 justify-between gap-2 p-3"
        >
            <View className="greyball-border bg-primary h-[32px] items-center justify-center px-3">
                <IconAsset width={18} />
            </View>
            <TypographyH5 className="w-full text-left text-sm font-medium">
                {text}
            </TypographyH5>
        </Button>
    );
}
