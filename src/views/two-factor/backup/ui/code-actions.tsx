import Copy from 'lucide-react-native/icons/copy';
import Download from 'lucide-react-native/icons/download';
import { View } from 'react-native';

import { useCopyCodes } from '@/views/two-factor/backup/model/hooks/use-copy-codes';
import { useDownloadCodes } from '@/views/two-factor/backup/model/hooks/use-download-codes';

import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';

interface CodeActionsProps {
    codes: string[];
}

export function CodeActions({ codes }: CodeActionsProps) {
    const copy = useCopyCodes();
    const download = useDownloadCodes();

    return (
        <View className="flex-row gap-2.5">
            <Button variant="outline" className="flex-1" onPress={() => copy(codes)}>
                <Icon as={Copy} />
                Copy
            </Button>
            <Button variant="outline" className="flex-1" onPress={() => download(codes)}>
                <Icon as={Download} />
                Download
            </Button>
        </View>
    );
}
