import Search from 'lucide-react-native/icons/search';
import X from 'lucide-react-native/icons/x';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Input } from '@/shared/ui/input';
import { SafeTop } from '@/shared/ui/safe-top';

interface SearchTopBarProps {
    value: string;
    onChangeText: (text: string) => void;
    onCancel: () => void;
}

export function SearchTopBar({ value, onChangeText, onCancel }: SearchTopBarProps) {
    const [focused, setFocused] = useState(true);

    return (
        <>
            <SafeTop />
            <View className="flex-row items-center gap-3 px-4">
                <View
                    className={cn(
                        'bg-surface h-12 flex-1 flex-row items-center gap-2.5 rounded-lg border px-3.5',
                        focused ? 'border-primary' : 'border-border',
                    )}
                >
                    <Icon as={Search} className="text-text-muted size-5" />
                    <Input
                        autoFocus
                        aria-label="Search"
                        value={value}
                        onChangeText={onChangeText}
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        returnKeyType="search"
                        autoCapitalize="none"
                        autoCorrect={false}
                        placeholder="Fighters, events, organizations"
                        className="h-full flex-1 border-0 bg-transparent px-0 outline-none"
                    />
                    {value.length > 0 ? (
                        <Pressable
                            role="button"
                            aria-label="Clear search"
                            hitSlop={14}
                            onPress={() => onChangeText('')}
                            className="active:opacity-70"
                        >
                            <Icon as={X} className="text-text-muted size-4" />
                        </Pressable>
                    ) : null}
                </View>
                <Button
                    variant="link"
                    className="h-11 px-0"
                    textClassName="text-body"
                    onPress={onCancel}
                >
                    Cancel
                </Button>
            </View>
        </>
    );
}
