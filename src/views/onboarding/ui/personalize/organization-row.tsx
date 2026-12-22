import { Pressable } from 'react-native';

import { SelectCheck } from '@/views/onboarding/ui/personalize/select-check';

import type { PersonalizeOption } from '@/shared/api/mock/personalize/personalize';
import { OrgMark } from '@/shared/ui/org-mark';
import { Text } from '@/shared/ui/text';

type OrganizationRowProps = {
    organization: PersonalizeOption;
    on: boolean;
    onToggle: () => void;
};

export function OrganizationRow({
    organization,
    on,
    onToggle,
}: OrganizationRowProps) {
    return (
        <Pressable
            role="checkbox"
            aria-checked={on}
            aria-label={organization.name}
            onPress={onToggle}
            className="border-divider min-h-11 flex-row items-center gap-3.5 border-b py-2.5 active:opacity-70"
        >
            <OrgMark
                initials={organization.initials}
                textClassName="text-[14px] font-bold"
                className="size-11"
            />
            <Text className="text-body flex-1 font-semibold">
                {organization.name}
            </Text>
            <SelectCheck on={on} />
        </Pressable>
    );
}
