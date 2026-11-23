import { Play } from 'lucide-react-native';
import { Pressable } from 'react-native';
import { useCSSVariable } from 'uniwind';

import { cn } from '@/shared/lib/class-names/cn';
import { getOpenableUrl, openLink } from '@/shared/lib/open-link';
import { Icon } from '@/shared/ui/icon';

interface FighterDetailsMediaLinkProps {
    mediaLink: { linkURI: string } | null;
    ariaLabel: string;
    className?: string;
}

/**
 * Play button for a fight's video: opens the link in the in-app browser, or
 * shows a disabled state when there is no link that can be opened.
 */
export function FighterDetailsMediaLink({
    mediaLink,
    ariaLabel,
    className,
}: FighterDetailsMediaLinkProps) {
    const background = useCSSVariable('--color-background');
    const iconColor = typeof background === 'string' ? background : undefined;
    const baseClasses = cn(
        'greyball-border h-[34px] w-[54px] items-center justify-center',
        className,
    );

    if (mediaLink && getOpenableUrl(mediaLink.linkURI)) {
        return (
            <Pressable
                role="link"
                aria-label={ariaLabel}
                onPress={() => {
                    openLink(mediaLink.linkURI);
                }}
                className={cn(baseClasses, 'bg-primary active:opacity-90')}
            >
                <Icon
                    as={Play}
                    className="size-5"
                    color={iconColor}
                    fill={iconColor}
                />
            </Pressable>
        );
    }

    return (
        <Pressable
            role="button"
            aria-label="No video available"
            aria-disabled
            disabled
            className={cn(baseClasses, 'bg-surface-11')}
        >
            <Icon
                as={Play}
                className="size-5"
                color={iconColor}
                fill={iconColor}
            />
        </Pressable>
    );
}
