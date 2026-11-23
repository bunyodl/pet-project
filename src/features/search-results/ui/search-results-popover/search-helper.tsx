import { Search } from 'lucide-react-native';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { TypographyP, TypographySmall } from '@/shared/ui/typography';

export function SearchHelper() {
    return (
        <View className="items-center justify-center gap-3 py-8">
            <Icon as={Search} className="text-muted-foreground size-10" />
            <View>
                <TypographyP className="text-foreground text-center font-medium">
                    Start typing to search
                </TypographyP>
                <TypographySmall className="text-muted-foreground text-center">
                    Search for fighters, organizations, or events
                </TypographySmall>
            </View>
        </View>
    );
}
