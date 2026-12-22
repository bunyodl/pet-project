import { Shield } from 'lucide-react-native';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { RULE_BADGE, RULE_BADGE_TEXT } from '../config/rule-badge';
import type { IntroRule } from '../lib/build-intro-rules';

export function IntroRuleItem({ rule }: { rule: IntroRule }) {
    return (
        <View className="flex-row items-start gap-3.5">
            <View
                aria-hidden
                className={cn(
                    'rounded-pill h-8 min-w-[52px] items-center justify-center px-2',
                    RULE_BADGE[rule.tone],
                )}
            >
                {rule.badge ? (
                    <Text
                        className={cn(
                            'text-caption font-bold',
                            RULE_BADGE_TEXT[rule.tone],
                        )}
                    >
                        {rule.badge}
                    </Text>
                ) : (
                    <Icon
                        as={Shield}
                        className={cn(
                            'size-[18px]',
                            RULE_BADGE_TEXT[rule.tone],
                        )}
                    />
                )}
            </View>
            <View className="flex-1 gap-0.5">
                <Text className="text-body-lg text-ink font-semibold">
                    {rule.title}
                </Text>
                <Text className="text-body-sm text-text-muted">
                    {rule.body}
                </Text>
            </View>
        </View>
    );
}
