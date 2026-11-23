import { useState } from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import type { FloatingLabelSelectProps } from '@/shared/ui/floating-label-select/model/types';
import { SelectContent } from '@/shared/ui/floating-label-select/ui/select-content';
import { SelectTrigger } from '@/shared/ui/floating-label-select/ui/select-trigger';
import { Popover, PopoverTrigger } from '@/shared/ui/popover';

export function FloatingLabelSelect({
    label,
    placeholder = 'Select option',
    searchPlaceholder = 'Search',
    options,
    value,
    disabled = false,
    isLoading = false,
    searchable = true,
    hasError = false,
    includeImage = true,
    searchValue = '',
    onSearchChange,
    onChange,
    className,
    triggerClassName,
    listClassName,
    showClearButton = false,
    onClear,
    onLoadMore,
    hasNextPage = false,
    isFetchingNextPage = false,
    onOptionLinkPress,
}: FloatingLabelSelectProps) {
    const [open, setOpen] = useState(false);

    const selectedOption = options.find(
        option => String(option.value) === String(value ?? ''),
    );

    const handleSelect = (
        option: FloatingLabelSelectProps['options'][number],
    ) => {
        onChange(option.value, option);
        setOpen(false);
    };

    // Block popover from opening when showClearButton is true (disabled
    // state with clear option)
    const handleOpenChange = (newOpen: boolean) => {
        if (newOpen && (showClearButton || disabled)) return;
        setOpen(newOpen);
    };

    return (
        <View className={cn('relative', className)}>
            <Popover open={open} onOpenChange={handleOpenChange}>
                <PopoverTrigger asChild disabled={disabled || showClearButton}>
                    <SelectTrigger
                        label={label}
                        placeholder={placeholder}
                        selectedOptionLabel={selectedOption?.label}
                        open={open}
                        disabled={disabled}
                        hasError={hasError}
                        className={triggerClassName}
                        showClearButton={showClearButton}
                        onClear={onClear}
                    />
                </PopoverTrigger>
                <SelectContent
                    searchable={searchable}
                    searchPlaceholder={searchPlaceholder}
                    searchValue={searchValue}
                    onSearchChange={onSearchChange}
                    options={options}
                    isLoading={isLoading}
                    includeImage={includeImage}
                    listClassName={listClassName}
                    onSelect={handleSelect}
                    onOptionLinkPress={onOptionLinkPress}
                    onLoadMore={onLoadMore}
                    hasNextPage={hasNextPage}
                    isFetchingNextPage={isFetchingNextPage}
                />
            </Popover>
        </View>
    );
}
