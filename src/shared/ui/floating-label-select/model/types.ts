export interface FloatingSelectOption {
    value: string | number;
    label: string;
    description?: string;
    imageURI?: string | null;
    href?: string;
}

export interface FloatingLabelSelectProps {
    label: string;
    placeholder?: string;
    searchPlaceholder?: string;
    options: FloatingSelectOption[];
    value: string | number | null;
    disabled?: boolean;
    isLoading?: boolean;
    searchable?: boolean;
    hasError?: boolean;
    includeImage?: boolean;
    searchValue?: string;
    onSearchChange?: (value: string) => void;
    onChange: (
        value: string | number | null,
        option?: FloatingSelectOption | null,
    ) => void;
    className?: string;
    triggerClassName?: string;
    listClassName?: string;
    /** Show X icon instead of ChevronDown for clearing pre-filled values */
    showClearButton?: boolean;
    /** Callback when the clear button is clicked */
    onClear?: () => void;
    /** Callback to load more items (infinite scroll) */
    onLoadMore?: () => void;
    /** Whether there are more pages to fetch */
    hasNextPage?: boolean;
    /** Whether fetching next page */
    isFetchingNextPage?: boolean;
    /**
     * Web renders `option.href` as a Link; `shared` cannot import the
     * router, so the caller navigates.
     */
    onOptionLinkPress?: (href: string) => void;
}
