const CLOCK_FORMAT: Intl.DateTimeFormatOptions = {
    hour: 'numeric',
    minute: '2-digit',
};

interface StartSource {
    time: string | null;
    startsAt: string | null;
}

export interface StartTime {
    clock: string;
    zone: string | null;
}

export function getStartTime({ time, startsAt }: StartSource): StartTime | null {
    const instant = time && startsAt ? new Date(startsAt) : null;

    if (!instant || Number.isNaN(instant.getTime())) {
        return null;
    }

    const zone = new Intl.DateTimeFormat('en-US', {
        timeZoneName: 'short',
    })
        .formatToParts(instant)
        .find(part => part.type === 'timeZoneName');

    return {
        clock: new Intl.DateTimeFormat('en-US', CLOCK_FORMAT).format(instant),
        zone: zone?.value ?? null,
    };
}
