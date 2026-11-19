import { type Href, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';

import {
    FloatingLabelSelect,
    type FloatingSelectOption,
} from '@/shared/ui/floating-label-select';

import { subjectToSingularMap } from '../lib/constants/subject-mapping';
import { useSubjectEntityOptions } from '../model/hooks/use-subject-entity-options';
import type { ContactSubject } from '../model/schemas/contact-form.schema';

interface SubjectEntitySelectProps {
    subject: ContactSubject;
    value: number | null;
    onChange: (value: number | null, label: string | null) => void;
    hasError?: boolean;
    /** Locked, as when the form is pre-filled from the suggest-edit dialog. */
    disabled?: boolean;
    /** Name shown while locked, if the loaded options do not have the entity. */
    initialEntityName?: string | null;
    /** X icon instead of the chevron, to clear the pre-filled value. */
    showClearButton?: boolean;
    onClear?: () => void;
}

export function SubjectEntitySelect({
    subject,
    value,
    onChange,
    hasError = false,
    disabled = false,
    initialEntityName,
    showClearButton = false,
    onClear,
}: SubjectEntitySelectProps) {
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [searchSubject, setSearchSubject] = useState(subject);
    // A new subject starts a new search (state adjusted during render).
    if (searchSubject !== subject) {
        setSearchSubject(subject);
        setSearch('');
    }

    const {
        options,
        isLoading,
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    } = useSubjectEntityOptions({ subject, search });
    const singular = subjectToSingularMap[subject];

    // Locked with a name: show it even when the entity is not on page one.
    const displayOptions = useMemo<FloatingSelectOption[]>(() => {
        const missing =
            disabled &&
            value !== null &&
            initialEntityName &&
            !options.some(option => option.value === value);
        return missing
            ? [{ value, label: initialEntityName }, ...options]
            : options;
    }, [disabled, value, initialEntityName, options]);

    return (
        <FloatingLabelSelect
            label={`Select ${singular}`}
            placeholder={`Select ${singular}`}
            options={displayOptions}
            value={value}
            searchable={!disabled}
            searchValue={search}
            onSearchChange={setSearch}
            isLoading={isLoading}
            listClassName="max-h-72"
            hasError={hasError}
            disabled={disabled}
            showClearButton={showClearButton}
            onClear={onClear}
            onLoadMore={fetchNextPage}
            hasNextPage={hasNextPage}
            isFetchingNextPage={isFetchingNextPage}
            onOptionLinkPress={href => router.push(href as Href)}
            onChange={(next, option) =>
                onChange(
                    typeof next === 'number' ? next : Number(next) || null,
                    option?.label ?? null,
                )
            }
        />
    );
}
