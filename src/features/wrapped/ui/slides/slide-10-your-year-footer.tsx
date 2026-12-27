import { Link } from 'expo-router';
import Share from 'lucide-react-native/icons/share';

import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import type { WrappedFooterProps } from '../../types/wrapped-slide.type';
import { WrappedEntrance } from '../wrapped-entrance';

const COPY = {
    share: 'Share My Year',
    watchAgain: 'Watch Again',
};

export function SlideYourYearFooter({ onRestart }: WrappedFooterProps) {
    return (
        <WrappedEntrance kind="rise" delay={1.2} className="gap-2">
            <Link href={routes.wrapped.share} asChild>
                <Button variant="white" size="cta" textClassName="font-bold">
                    <Icon as={Share} />
                    <Text>{COPY.share}</Text>
                </Button>
            </Link>
            <Button
                variant="text"
                size="xl"
                textClassName="text-on-dark text-body font-semibold"
                onPress={onRestart}
            >
                {COPY.watchAgain}
            </Button>
        </WrappedEntrance>
    );
}
