import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import {QRCodeCanvas}  from 'qrcode.react';
import AppLayout from '@/layouts/AppLayout';

export default function ShowEvent({ event }: any) {
    const eventTime = new Date(event.event_at).getTime();
    const [timeLeft, setTimeLeft] = useState(eventTime - Date.now());
    const [revealed, setRevealed] = useState(false);

    const shareUrl = window.location.href;

    useEffect(() => {
        const timer = setInterval(() => {
            const diff = eventTime - Date.now();

            if (diff <= 0) {
                setTimeLeft(0);
                setRevealed(true);
                clearInterval(timer);
            } else {
                setTimeLeft(diff);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [eventTime]);

    function formatTime(ms: number) {
        const total = Math.floor(ms / 1000);
        const h = Math.floor(total / 3600);
        const m = Math.floor((total % 3600) / 60);
        const s = total % 60;
        return `${h}h : ${m}m : ${s}s`;
    }

    return (
        <AppLayout title={event.title}>
            <div className="flex min-h-screen items-center justify-center px-6">
                <div className="w-full max-w-md rounded-xl border bg-white p-8 text-center dark:bg-[#111]">

                    <h1 className="mb-2 text-xl font-semibold">
                        {event.title}
                    </h1>

                    {!revealed ? (
                        <>
                            <p className="mt-4 text-sm text-gray-500">
                                Someone created this moment just for you
                            </p>

                            <p className="mt-6 text-3xl font-mono">
                                {formatTime(timeLeft)}
                            </p>

                            <p className="mt-4 text-xs text-gray-400">
                                Waiting for the reveal…
                            </p>
                        </>
                    ) : (
                        <>
                            <p className="mb-4 text-lg">🎉 It’s time 🎉</p>

                            <p className="mb-6 text-gray-700 dark:text-gray-300">
                                {event.content}
                            </p>

                            {/* SHARE SECTION */}
                            <div className="mt-8 border-t pt-6">
                                <p className="mb-2 text-sm text-gray-500">
                                    Share this moment
                                </p>

                                <input
                                    readOnly
                                    value={shareUrl}
                                    className="mb-4 w-full rounded border px-3 py-2 text-sm"
                                    onClick={(e) => (e.target as HTMLInputElement).select()}
                                />

                                <div className="flex justify-center">
                                    <QRCodeCanvas value={shareUrl} size={160} />
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
