import { Image } from 'expo-image';
import { ChevronDown } from 'lucide-react-native';
import { View } from 'react-native';
import { withUniwind } from 'uniwind';

import { cn } from '@/shared/lib/class-names/cn';
import { getValidImageSrc } from '@/shared/lib/images/get-valid-image-src';
import { Button } from '@/shared/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';
import { Icon } from '@/shared/ui/icon';
import { TypographyH1, TypographySpan } from '@/shared/ui/typography';

import { useFighterDetailsCardStats } from '../../model/hooks/use-fighter-details-card-stats';
import type { FighterProfileResponse } from '../../types/fighter-profile-response.type';
import type { FightingRecordDetailsResponse } from '../../types/fighting-record-details-response.type';
import { FighterFlag } from '../fighter-flag';

const StyledImage = withUniwind(Image);

interface FighterDetailsCardMobileHeaderProps {
    fighterProfile: FighterProfileResponse;
    fightingRecords: FightingRecordDetailsResponse[];
    selectedDiscipline: string;
    onDisciplineChange: (discipline: string) => void;
}

export function FighterDetailsCardMobileHeader({
    fighterProfile,
    fightingRecords,
    selectedDiscipline,
    onDisciplineChange,
}: FighterDetailsCardMobileHeaderProps) {
    const { disciplines, recordString } = useFighterDetailsCardStats({
        fightingRecords,
        selectedDiscipline,
    });
    const profilePicSrc = getValidImageSrc(fighterProfile.profilePicURI);

    return (
        <View className="flex-row items-start gap-4">
            {profilePicSrc && (
                <View className="size-[81px] shrink-0 overflow-hidden rounded-full">
                    <StyledImage
                        source={{ uri: profilePicSrc }}
                        accessible
                        accessibilityLabel={`${fighterProfile.fullName} profile photo`}
                        contentFit="cover"
                        className="size-full"
                    />
                </View>
            )}

            <View className="flex-1 flex-col gap-1.5">
                <TypographyH1 className="text-left text-base font-semibold">
                    {fighterProfile.fullName}
                </TypographyH1>

                <View className="flex-row items-center gap-1.5">
                    <FighterFlag
                        fighterProfile={fighterProfile}
                        className="h-4 w-[23px]"
                    />
                    {fighterProfile.nickname && (
                        <TypographySpan className="text-tertiary text-sm font-medium">
                            &quot;{fighterProfile.nickname}&quot;
                        </TypographySpan>
                    )}
                </View>
            </View>

            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="outline"
                        className="border-line-1 h-8 gap-1.5 rounded-full px-3"
                        textClassName="text-base font-bold"
                    >
                        {recordString}
                        <Icon as={ChevronDown} className="size-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-[140px]">
                    {disciplines.map(discipline => (
                        <DropdownMenuItem
                            key={discipline.value}
                            onPress={() => {
                                onDisciplineChange(discipline.value);
                            }}
                            className={cn(
                                selectedDiscipline === discipline.value &&
                                    'bg-accent',
                            )}
                        >
                            {discipline.label}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </View>
    );
}
