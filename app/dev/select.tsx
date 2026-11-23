import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { toast } from 'sonner-native';

import {
    FloatingLabelSelect,
    type FloatingSelectOption,
} from '@/shared/ui/floating-label-select';
import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';
import { Text } from '@/shared/ui/text';

const SUBJECTS: FloatingSelectOption[] = [
    { value: 'athletes', label: 'Athletes' },
    { value: 'events', label: 'Events' },
    { value: 'organizations', label: 'Organizations' },
    { value: 'miscellaneous', label: 'Miscellaneous' },
];

const LOGO =
    'https://greyball-files.s3.amazonaws.com/organizations/01HFXNF4R9CTFZXRPDRVF69W6M.png';
const FIRST = ['Ethan', 'Travis', 'Justin', 'Blair', 'Tyler', 'Marco'];
const LAST = ['Melisano', 'Hill', 'Jamar', 'Prince', 'Diaz', 'Rossi'];
const NICKNAMES = ['The Sniper', 'Monster', undefined];

const ATHLETE_COUNT = 60;
const ATHLETES: FloatingSelectOption[] = Array.from(
    { length: ATHLETE_COUNT },
    (_, i) => ({
        value: i + 1,
        label: `${FIRST[i % 6]} ${LAST[Math.floor(i / 6) % 6]} ${i + 1}`,
        description: NICKNAMES[i % 3],
        imageURI: i % 4 === 0 ? LOGO : null,
        href: `/fighters/athlete-${i + 1}`,
    }),
);
const PAGE_SIZE = 15;

function usePagedAthletes(search: string) {
    const [pages, setPages] = useState(1);
    const [isFetchingNextPage, setFetching] = useState(false);
    const matching = ATHLETES.filter(option =>
        option.label.toLowerCase().includes(search.trim().toLowerCase()),
    );

    useEffect(() => {
        if (!isFetchingNextPage) return;
        const timer = setTimeout(() => {
            setPages(p => p + 1);
            setFetching(false);
        }, 800);
        return () => clearTimeout(timer);
    }, [isFetchingNextPage]);

    return {
        options: matching.slice(0, pages * PAGE_SIZE),
        hasNextPage: matching.length > pages * PAGE_SIZE,
        isFetchingNextPage,
        onLoadMore: () => setFetching(true),
    };
}

export default function SelectDemo() {
    const insets = useSafeAreaInsets();
    const [subject, setSubject] = useState<string | number | null>(null);
    const [athlete, setAthlete] = useState<string | number | null>(null);
    const [search, setSearch] = useState('');
    const [prefilled, setPrefilled] = useState<string | number | null>(3);
    const paged = usePagedAthletes(search);

    return (
        <KeyboardAwareScrollView
            className="bg-background"
            contentContainerStyle={{
                paddingTop: insets.top + 16,
                paddingBottom: insets.bottom + 16,
                paddingHorizontal: 16,
            }}
        >
            <View className="gap-6">
                <Text className="text-2xl font-bold">Select</Text>
                <FloatingLabelSelect
                    label="Subject"
                    placeholder="Subject"
                    options={SUBJECTS}
                    value={subject}
                    onChange={setSubject}
                    searchable={false}
                    includeImage={false}
                />
                <FloatingLabelSelect
                    label="Select athlete"
                    placeholder="Select athlete"
                    options={paged.options}
                    value={athlete}
                    onChange={setAthlete}
                    searchValue={search}
                    onSearchChange={setSearch}
                    listClassName="max-h-72"
                    onLoadMore={paged.onLoadMore}
                    hasNextPage={paged.hasNextPage}
                    isFetchingNextPage={paged.isFetchingNextPage}
                    onOptionLinkPress={href => toast(href)}
                />
                <FloatingLabelSelect
                    label="Athlete (pre-filled)"
                    options={ATHLETES}
                    value={prefilled}
                    onChange={setPrefilled}
                    showClearButton={prefilled !== null}
                    onClear={() => setPrefilled(null)}
                    listClassName="max-h-72"
                />
                <FloatingLabelSelect
                    label="Subject (error)"
                    options={SUBJECTS}
                    value={null}
                    onChange={() => {}}
                    searchable={false}
                    includeImage={false}
                    hasError
                />
                <FloatingLabelSelect
                    label="Subject (disabled)"
                    options={SUBJECTS}
                    value="events"
                    onChange={() => {}}
                    disabled
                />
            </View>
        </KeyboardAwareScrollView>
    );
}
