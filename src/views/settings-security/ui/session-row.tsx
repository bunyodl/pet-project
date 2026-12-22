import { RowAction } from '@/views/settings-security/ui/row-action';
import { SecurityRow } from '@/views/settings-security/ui/security-row';

import {
    formatLastActive,
    type SessionItem,
} from '@/features/security-settings';

import { Text } from '@/shared/ui/text';

type SessionRowProps = {
    session: SessionItem;
    now: number;
    online: boolean;
    onSignOut: (sessionId: string) => void;
};

export function SessionRow({
    session,
    now,
    online,
    onSignOut,
}: SessionRowProps) {
    return (
        <SecurityRow
            label={
                session.current
                    ? `${session.device} · This device`
                    : session.device
            }
            description={formatLastActive(
                session.lastActiveAt,
                session.current,
                now,
            )}
            trailing={
                session.current ? (
                    <Text className="text-body-sm text-win">Current</Text>
                ) : (
                    <RowAction
                        label="Sign Out"
                        accessibilityLabel={`Sign out ${session.device}`}
                        onPress={() => onSignOut(session.id)}
                    />
                )
            }
            offline={!online && !session.current}
        />
    );
}
