export type PushPermission = 'granted' | 'denied' | 'undetermined';

export type PushTokenKind = 'expo' | 'device';

export type PushTokenResult =
    | { ok: true; kind: PushTokenKind; token: string }
    | { ok: false; reason: string };

export interface PushMessage {
    id: string;
    title: string | null;
    body: string | null;
    data: unknown;
}

export type Unsubscribe = () => void;

export interface LocalTestNotification {
    title: string;
    body: string;
    data: Record<string, string>;
    seconds: number;
}

export interface NotificationsPort {
    getPermission(): Promise<PushPermission>;
    getDevicePushToken(kind?: PushTokenKind): Promise<PushTokenResult>;
    addReceivedListener(listener: (message: PushMessage) => void): Unsubscribe;
    addResponseListener(listener: (message: PushMessage) => void): Unsubscribe;
    getLastResponse(): PushMessage | null;
    scheduleLocal(notification: LocalTestNotification): Promise<string>;
}

export interface PushDevice {
    deviceId?: string;
    platform: 'ios' | 'android';
    pushToken: string;
    tokenKind: PushTokenKind;
    locale: string;
    timeZone: string;
    appVersion: string;
}

export interface RegisteredDevice {
    deviceId: string;
}

export interface PushRegistrar {
    register(device: PushDevice): Promise<RegisteredDevice | null>;
    unregister(device: RegisteredDevice): Promise<void>;
}
