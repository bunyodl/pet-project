import Bookmark from 'lucide-react-native/icons/bookmark';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';

export function BookmarkBadge() {
    return (
        <View
            aria-hidden
            className="bg-primary-tint size-13 items-center justify-center rounded-full"
        >
            <Icon as={Bookmark} className="text-primary size-6" />
        </View>
    );
}
