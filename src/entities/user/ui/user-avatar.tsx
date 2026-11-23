import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { initialsFormatter } from '@/shared/utils/initials-formatter';

interface UserAvatarProps {
    username: string;
    image?: string | null;
    className: string;
}

export function UserAvatar({ username, image, className }: UserAvatarProps) {
    return (
        <Avatar className={className}>
            {image ? (
                <AvatarImage src={image} alt={`${username} avatar`} />
            ) : null}
            <AvatarFallback
                className="bg-primary"
                textClassName="text-primary-foreground"
            >
                {initialsFormatter(username)}
            </AvatarFallback>
        </Avatar>
    );
}
