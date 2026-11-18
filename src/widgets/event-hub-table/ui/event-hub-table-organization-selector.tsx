import { Search } from 'lucide-react-native';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Input } from '@/shared/ui/input';

interface EventHubTableOrganizationSelectorProps {
    search: string;
    onSearchChange: (text: string) => void;
}

// Only the search input of the web selector: its organization list is
// `hidden md:block`, so phones never see it.
export function EventHubTableOrganizationSelector({
    search,
    onSearchChange,
}: EventHubTableOrganizationSelectorProps) {
    return (
        <View className="border-border bg-popover w-full overflow-hidden rounded-md border">
            <View className="flex-row items-center gap-2 border-b px-3">
                <Icon
                    as={Search}
                    opacity={0.5}
                    className="text-popover-foreground size-[25px]"
                />
                <Input
                    value={search}
                    onChangeText={onSearchChange}
                    placeholder="Search"
                    aria-label="Search"
                    placeholderTextColorClassName="accent-tone-3"
                    className="ml-2 h-[57px] w-auto flex-1 rounded-md border-0 bg-transparent px-0 py-3 text-base shadow-none"
                />
            </View>
        </View>
    );
}
