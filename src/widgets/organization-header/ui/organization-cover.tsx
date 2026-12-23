import ArrowLeft from 'lucide-react-native/icons/arrow-left';
import Share from 'lucide-react-native/icons/share';
import { Share as NativeShare, View } from 'react-native';

import { IconButton } from '@/shared/ui/icon-button';
import { PinnedBack } from '@/shared/ui/pinned-back';
import { useSafeTopHeight } from '@/shared/ui/safe-top';
import { Text } from '@/shared/ui/text';

import { GHOST_ALIAS } from '../config/header-style';
import { buildShareUrl } from '../lib/build-share-url';
import { useBackOrHome } from '../model/hooks/use-back-or-home';

interface OrganizationCoverProps {
    slug: string;
    alias: string;
}

export function OrganizationCover({ slug, alias }: OrganizationCoverProps) {
    const goBack = useBackOrHome();
    const topOffset = useSafeTopHeight();

    return (
        <View className="bg-ink relative h-55 overflow-hidden">
            <Text
                aria-hidden
                numberOfLines={1}
                className={`${GHOST_ALIAS} absolute bottom-14 left-4 uppercase`}
            >
                {alias}
            </Text>
            <View
                className="absolute inset-x-4 flex-row items-center justify-between"
                style={{ top: topOffset }}
            >
                <PinnedBack
                    scrolled={<IconButton icon={ArrowLeft} label="Back" onPress={goBack} />}
                >
                    <IconButton icon={ArrowLeft} label="Back" variant="dark" onPress={goBack} />
                </PinnedBack>
                <IconButton
                    icon={Share}
                    label="Share organization"
                    variant="dark"
                    onPress={() => {
                        void NativeShare.share({
                            message: buildShareUrl(slug),
                        });
                    }}
                />
            </View>
        </View>
    );
}
