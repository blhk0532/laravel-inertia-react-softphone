import { Head } from '@inertiajs/react';
import React, { useState } from 'react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { dashboard } from '@/routes';
import SoftPhone from 'react-softphone';

export default function Dashboard() {
    const [softPhoneOpen, setSoftPhoneOpen] = useState(false);

    const [callVolume, setCallVolume] = useState(() => {
        const saved = localStorage.getItem('softphone-call-volume');
        return saved ? parseFloat(saved) : 0.8;
    });

    const [ringVolume, setRingVolume] = useState(() => {
        const saved = localStorage.getItem('softphone-ring-volume');
        return saved ? parseFloat(saved) : 0.6;
    });

    const [notifications, setNotifications] = useState(() => {
        const saved = localStorage.getItem('softphone-notifications');
        return saved ? JSON.parse(saved) : true;
    });

    const [connectOnStart, setConnectOnStart] = useState(() => {
        const saved = localStorage.getItem('softphone-connect-on-start');
        return saved ? JSON.parse(saved) : false;
    });

    const saveConnectOnStart = (value: boolean) => {
        setConnectOnStart(value);
        localStorage.setItem('softphone-connect-on-start', String(value));
    };

    const saveNotifications = (value: boolean) => {
        setNotifications(value);
        localStorage.setItem('softphone-notifications', String(value));
    };

    const saveCallVolume = (value: number) => {
        setCallVolume(value);
        localStorage.setItem('softphone-call-volume', String(value));
    };

    const saveRingVolume = (value: number) => {
        setRingVolume(value);
        localStorage.setItem('softphone-ring-volume', String(value));
    };

const sipConfig = {
  domain: '34.51.166.196',
  uri: 'sip:100@34.51.166.196',
  password: '',   // from pjsip.conf
  ws_servers: 'ws://34.51.166.196:8088/ws',
  display_name: 'Test',
  debug: true,
  session_timers_refresh_method: 'invite'
};

    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                </div>
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                </div>
            </div>

            <SoftPhone
                softPhoneOpen={softPhoneOpen}
                setSoftPhoneOpen={setSoftPhoneOpen}
                callVolume={callVolume}
                ringVolume={ringVolume}
                connectOnStart={connectOnStart}
                notifications={notifications}
                config={sipConfig}
                setConnectOnStartToLocalStorage={saveConnectOnStart}
                setNotifications={saveNotifications}
                setCallVolume={saveCallVolume}
                setRingVolume={saveRingVolume}
                builtInLauncher={true}
                launcherPosition="bottom-right"
                launcherSize="medium"
                launcherColor="primary"
            />
        </>
    );
}

Dashboard.layout = (props: { currentTeam?: { slug: string } | null }) => ({
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: props.currentTeam ? dashboard(props.currentTeam.slug) : '/',
        },
    ],
});
