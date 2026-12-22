import { cn } from '@/shared/lib/class-names/cn';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';

type WrappedFaceProps = {
    initials: string;
    className?: string;
};

export function WrappedFace({ initials, className }: WrappedFaceProps) {
    return (
        <Avatar
            size="lg"
            aria-hidden
            className={cn('border-on-dark size-21 border-3', className)}
        >
            <AvatarFallback
                className="bg-on-dark-fill"
                textClassName="text-on-dark text-[26px] font-bold"
            >
                {initials}
            </AvatarFallback>
        </Avatar>
    );
}
