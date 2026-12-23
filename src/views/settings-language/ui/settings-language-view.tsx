import { ScrollView, View } from 'react-native';

import { keepEnglish } from '@/views/settings-language/lib/keep-english';
import { LanguageHeader } from '@/views/settings-language/ui/language-header';

import { OptionCard, OptionCardGroup } from '@/shared/ui/option-card';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { Text } from '@/shared/ui/text';

export function SettingsLanguageView() {
    return (
        <View className="bg-surface-subtle flex-1">
            <ScreenEnter>
                <ScrollView contentContainerClassName="gap-6 px-4 pb-10">
                    <LanguageHeader />
                    <View className="gap-2.5">
                        <OptionCardGroup aria-label="Language">
                            <OptionCard
                                title="English"
                                subtitle="Matches your phone"
                                selected
                                onSelect={keepEnglish}
                            />
                        </OptionCardGroup>
                        <Text className="text-caption text-text-muted">
                            More languages are on the way. When your phone’s language is supported,
                            Greyball switches to it by itself.
                        </Text>
                    </View>
                </ScrollView>
            </ScreenEnter>
        </View>
    );
}
