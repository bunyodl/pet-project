import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

type SectionErrorProps = {
    message: string;
    onRetry: () => void;
};

export function SectionError({ message, onRetry }: SectionErrorProps) {
    return (
        <View className="p-3.5">
            <Banner
                variant="error"
                message={message}
                action={
                    <Button
                        variant="white"
                        size="sm"
                        shape="pill"
                        onPress={onRetry}
                    >
                        Retry
                    </Button>
                }
            />
        </View>
    );
}
