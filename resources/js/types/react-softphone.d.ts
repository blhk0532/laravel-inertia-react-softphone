declare module 'react-softphone' {
    import { ComponentType } from 'react';

    interface SipConfig {
        domain: string;
        uri: string;
        password: string;
        ws_servers: string;
        display_name: string;
        debug?: boolean;
        session_timers_refresh_method?: string;
    }

    interface SoftPhoneProps {
        softPhoneOpen: boolean;
        setSoftPhoneOpen: (open: boolean) => void;
        callVolume: number;
        ringVolume: number;
        connectOnStart: boolean;
        notifications: boolean;
        config: SipConfig;
        setConnectOnStartToLocalStorage: (value: boolean) => void;
        setNotifications: (value: boolean) => void;
        setCallVolume: (value: number) => void;
        setRingVolume: (value: number) => void;
        builtInLauncher?: boolean;
        launcherPosition?: string;
        launcherSize?: string;
        launcherColor?: string;
        asteriskAccounts?: Array<{ name: string; extension: string }>;
        timelocale?: string;
    }

    const SoftPhone: ComponentType<SoftPhoneProps>;
    export default SoftPhone;
}
