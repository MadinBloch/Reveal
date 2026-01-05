import AppLayout from '@/layouts/AppLayout';
import { Link } from '@inertiajs/react';
import { useState } from 'react';

export default function Created({ event }: any) {
    const receiverUrl = `${window.location.origin}/s/${event.slug}`;
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(receiverUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <AppLayout title="Your Surprise is Ready">
            <div className="relative min-h-screen px-6 py-20">
                {/* Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-white to-amber-50 dark:from-gray-900 dark:via-rose-950/20 dark:to-amber-950/20"></div>

                {/* Floating Celebration Elements */}
                <div className="absolute top-20 left-10 text-6xl opacity-30 animate-bounce" style={{animationDuration: '3s'}}>
                    🎉
                </div>
                <div className="absolute top-32 right-20 text-5xl opacity-25 animate-bounce" style={{animationDuration: '3.5s', animationDelay: '0.5s'}}>
                    ✨
                </div>
                <div className="absolute bottom-40 left-1/4 text-4xl opacity-20 animate-bounce" style={{animationDuration: '4s', animationDelay: '1s'}}>
                    💝
                </div>

                <div className="relative z-10 mx-auto max-w-4xl">
                    {/* Success Header with Animation */}
                    <div className="mb-12 text-center space-y-4">
                        <div className="inline-block animate-bounce">
                            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center shadow-2xl shadow-rose-500/40">
                                <span className="text-5xl">🎉</span>
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 bg-clip-text text-transparent">
                            Surprise Created Successfully!
                        </h1>
                        
                        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
                            Your heartfelt surprise for{' '}
                            <span className="font-bold text-rose-600 dark:text-rose-400">
                                {event.receiver_name}
                            </span>{' '}
                            is ready to create an unforgettable moment ✨
                        </p>
                    </div>

                    {/* Preview Card */}
                    <div className="mb-10 rounded-3xl border-2 border-rose-200/50 bg-white/80 backdrop-blur-sm p-8 shadow-2xl dark:bg-gray-900/80 dark:border-rose-900/30">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center">
                                <span className="text-xl">👁️</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">
                                    Receiver Experience Preview
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    This is how they'll see it
                                </p>
                            </div>
                        </div>

                        <div className="rounded-2xl border-2 border-rose-100 bg-gradient-to-br from-rose-50 via-pink-50 to-white p-8 text-center dark:from-rose-950/30 dark:via-pink-950/20 dark:to-gray-900 dark:border-rose-900/30">
                            {/* Decorative Elements */}
                            <div className="flex justify-center gap-3 mb-4 text-3xl opacity-60">
                                <span className="animate-bounce" style={{animationDelay: '0s', animationDuration: '2s'}}>💕</span>
                                <span className="animate-bounce" style={{animationDelay: '0.3s', animationDuration: '2.2s'}}>✨</span>
                                <span className="animate-bounce" style={{animationDelay: '0.6s', animationDuration: '2.4s'}}>💫</span>
                            </div>

                            <p className="mb-4 text-sm font-medium text-rose-600 dark:text-rose-400">
                                {event.sender_name} created something special for you
                            </p>

                            <h2 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">
                                {event.title}
                            </h2>

                            {/* Countdown Display */}
                            <div className="flex justify-center gap-3 mb-6">
                                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 flex flex-col items-center justify-center text-white shadow-lg">
                                    <span className="text-2xl font-bold">00</span>
                                    <span className="text-xs opacity-80">HRS</span>
                                </div>
                                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 flex flex-col items-center justify-center text-white shadow-lg">
                                    <span className="text-2xl font-bold">00</span>
                                    <span className="text-xs opacity-80">MIN</span>
                                </div>
                                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-rose-500 to-amber-500 flex flex-col items-center justify-center text-white shadow-lg">
                                    <span className="text-2xl font-bold">00</span>
                                    <span className="text-xs opacity-80">SEC</span>
                                </div>
                            </div>

                            <p className="text-xs text-gray-500 dark:text-gray-500 italic">
                                The countdown will begin when they open the link
                            </p>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid gap-4 sm:grid-cols-2 mb-8">
                        <Link
                            href={`/events/${event.slug}/preview`}
                            className="group flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 py-4 px-8 text-lg font-semibold text-white shadow-2xl shadow-rose-500/40 transition-all hover:scale-105 hover:shadow-rose-500/60"
                        >
                            <span>👀</span>
                            <span>Preview Experience</span>
                            <span className="transition-transform group-hover:translate-x-1">→</span>
                        </Link>

                        <button
                            onClick={handleCopy}
                            className="group relative flex items-center justify-center gap-3 rounded-full border-2 border-rose-300 dark:border-rose-700 bg-white dark:bg-gray-900 py-4 px-8 text-lg font-semibold text-gray-900 dark:text-white transition-all hover:scale-105 hover:border-rose-400 dark:hover:border-rose-600 hover:shadow-lg"
                        >
                            <span>{copied ? '✓' : '🔗'}</span>
                            <span>{copied ? 'Link Copied!' : 'Copy Share Link'}</span>
                        </button>
                    </div>

                    {/* Share Link Display */}
                    <div className="rounded-2xl border border-rose-200/50 bg-gradient-to-br from-white to-rose-50/50 p-6 dark:from-gray-900 dark:to-rose-950/20 dark:border-rose-900/30">
                        <div className="flex items-start gap-3 mb-4">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center flex-shrink-0">
                                <span className="text-sm">🔗</span>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                                    Share this link with {event.receiver_name}
                                </h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                    Send it via message, email, or any way you prefer
                                </p>
                                <div className="rounded-lg bg-gray-100 dark:bg-gray-800 p-3 font-mono text-sm text-gray-700 dark:text-gray-300 break-all">
                                    {receiverUrl}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Event Details Footer */}
                    <div className="mt-10 text-center space-y-3">
                        <div className="inline-block rounded-full bg-gradient-to-r from-rose-100 to-amber-100 dark:from-rose-950/50 dark:to-amber-950/50 px-6 py-3 border border-rose-200/50 dark:border-rose-900/30">
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                <span className="font-medium text-rose-600 dark:text-rose-400">Reveal Date:</span>{' '}
                                <span className="font-semibold">
                                    {new Date(event.event_at).toLocaleString('en-US', {
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </span>
                            </p>
                        </div>

                        <p className="text-xs text-gray-500 dark:text-gray-500 italic max-w-md mx-auto">
                            The surprise will automatically unlock at the scheduled time. Until then, they'll see a countdown building anticipation for your special moment.
                        </p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}