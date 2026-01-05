import { useEffect, useState } from 'react';

const QUESTIONS = [
    'Do you believe in the magic of perfect timing?',
    'Are you ready to feel something extraordinary?',
    'Do you trust in beautiful surprises?',
    'Can you feel how special this moment is?',
    'Are you ready to be amazed by someone who cares?',
    'Do you believe some moments are meant to be cherished forever?',
    'Is your heart ready for what comes next?',
    'Do you know how loved you are?',
    'Are you prepared to feel something wonderful?',
    'Can you sense the love that went into creating this?',
];

type Step = 'countdown' | 'entry' | 'question' | 'reveal';

export default function ReceiverFlow({
    event,
    preview = false,
}: {
    event: any;
    preview?: boolean;
}) {
    const eventTime = new Date(event.event_at).getTime();
    const [step, setStep] = useState<Step>('countdown');
    const [timeLeft, setTimeLeft] = useState(
        preview ? 10000 : eventTime - Date.now()
    );
    const [question] = useState(
        QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)]
    );
    const [isAnimating, setIsAnimating] = useState(false);

    // COUNTDOWN LOGIC (shared)
    useEffect(() => {
        if (step !== 'countdown') return;

        const timer = setInterval(() => {
            if (preview) {
                setTimeLeft((prev) => {
                    if (prev <= 1000) {
                        clearInterval(timer);
                        setStep('entry');
                        return 0;
                    }
                    return prev - 1000;
                });
            } else {
                const diff = eventTime - Date.now();
                if (diff <= 0) {
                    clearInterval(timer);
                    setTimeLeft(0);
                    setStep('entry');
                } else {
                    setTimeLeft(diff);
                }
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [step, preview, eventTime]);

    function format(ms: number) {
        const total = Math.max(0, Math.floor(ms / 1000));
        const d = Math.floor(total / 86400);
        const h = Math.floor((total % 86400) / 3600);
        const m = Math.floor((total % 3600) / 60);
        const s = total % 60;
        
        if (d > 0) {
            return { days: d, hours: h, minutes: m, seconds: s };
        }
        return { days: 0, hours: h, minutes: m, seconds: s };
    }

    const handleTransition = (nextStep: Step) => {
        setIsAnimating(true);
        setTimeout(() => {
            setStep(nextStep);
            setIsAnimating(false);
        }, 300);
    };

    const time = format(timeLeft);

    return (
        <div className="relative w-full max-w-2xl">
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-rose-500/20 via-pink-500/20 to-amber-500/20 blur-3xl opacity-60"></div>

            <div className={`rounded-3xl bg-white/80 backdrop-blur-xl p-10 text-center shadow-2xl border border-white/20 dark:bg-gray-900/80 dark:border-gray-800/50 transition-all duration-300 ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>

                {/* STEP 1 — COUNTDOWN */}
                {step === 'countdown' && (
                    <div className="space-y-8">
                        {/* Floating Hearts Animation */}
                        <div className="relative h-24 overflow-hidden">
                            <div className="absolute left-1/4 animate-bounce text-4xl opacity-60" style={{animationDelay: '0s', animationDuration: '3s'}}>
                                💕
                            </div>
                            <div className="absolute right-1/4 animate-bounce text-3xl opacity-70" style={{animationDelay: '1s', animationDuration: '2.5s'}}>
                                ✨
                            </div>
                            <div className="absolute left-1/3 bottom-0 animate-bounce text-2xl opacity-50" style={{animationDelay: '2s', animationDuration: '3.5s'}}>
                                💫
                            </div>
                        </div>

                        <div>
                            <p className="mb-2 text-sm font-medium text-rose-600 dark:text-rose-400 tracking-wider uppercase">
                                Something Special Awaits
                            </p>
                            <h2 className="text-2xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 bg-clip-text text-transparent">
                                Your Surprise Reveals In
                            </h2>
                        </div>

                        {/* Timer Grid */}
                        <div className="flex justify-center gap-4">
                            {time.days > 0 && (
                                <div className="flex flex-col items-center">
                                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg animate-pulse">
                                        {time.days}
                                    </div>
                                    <span className="text-xs mt-2 font-medium text-gray-600 dark:text-gray-400">DAYS</span>
                                </div>
                            )}
                            <div className="flex flex-col items-center">
                                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                                    {String(time.hours).padStart(2, '0')}
                                </div>
                                <span className="text-xs mt-2 font-medium text-gray-600 dark:text-gray-400">HOURS</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                                    {String(time.minutes).padStart(2, '0')}
                                </div>
                                <span className="text-xs mt-2 font-medium text-gray-600 dark:text-gray-400">MINUTES</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-rose-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg animate-pulse">
                                    {String(time.seconds).padStart(2, '0')}
                                </div>
                                <span className="text-xs mt-2 font-medium text-gray-600 dark:text-gray-400">SECONDS</span>
                            </div>
                        </div>

                        {preview && (
                            <div className="mt-6 inline-block rounded-full bg-amber-100 dark:bg-amber-900/30 px-4 py-2">
                                <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
                                    ✨ Preview Mode — Simulated Countdown
                                </p>
                            </div>
                        )}

                        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
                            Someone spent time creating this moment just for you. Get ready to feel something special.
                        </p>
                    </div>
                )}

                {/* STEP 2 — ENTRY */}
                {step === 'entry' && (
                    <div className="space-y-8 py-8">
                        <div className="relative">
                            {/* Sparkle Animation */}
                            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-6xl animate-bounce">
                                ✨
                            </div>
                        </div>

                        <div className="space-y-4 mt-12">
                            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-xl">
                                <span className="text-4xl">💌</span>
                            </div>

                            <h2 className="text-3xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 bg-clip-text text-transparent">
                                It's Time
                            </h2>

                            <p className="text-lg text-gray-700 dark:text-gray-300 max-w-md mx-auto leading-relaxed">
                                <span className="font-semibold text-rose-600 dark:text-rose-400">{event.sender_name}</span> created something special for you 💝
                            </p>
                        </div>

                        <button
                            onClick={() => handleTransition('question')}
                            className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 px-12 py-4 text-lg font-semibold text-white shadow-2xl shadow-rose-500/40 transition-all hover:scale-105 hover:shadow-rose-500/60"
                        >
                            <span>I'm Ready</span>
                            <span className="transition-transform group-hover:translate-x-1">→</span>
                        </button>
                    </div>
                )}

                {/* STEP 3 — QUESTION */}
                {step === 'question' && (
                    <div className="space-y-8 py-8">
                        <div className="space-y-6">
                            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center shadow-xl animate-pulse">
                                <span className="text-3xl">💭</span>
                            </div>

                            <div className="space-y-4">
                                <p className="text-sm font-medium text-rose-600 dark:text-rose-400 tracking-wider uppercase">
                                    Before We Continue
                                </p>
                                
                                <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100 max-w-lg mx-auto leading-relaxed">
                                    {question}
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => handleTransition('reveal')}
                            className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 px-12 py-4 text-lg font-semibold text-white shadow-2xl shadow-rose-500/40 transition-all hover:scale-105 hover:shadow-rose-500/60"
                        >
                            <span>Yes, I Do</span>
                            <span className="transition-transform group-hover:translate-x-1">→</span>
                        </button>
                    </div>
                )}

                {/* STEP 4 — REVEAL */}
                {step === 'reveal' && (
                    <div className="space-y-8 py-8">
                        {/* Celebration Header */}
                        <div className="space-y-4">
                            <div className="flex justify-center gap-3 text-5xl animate-bounce">
                                <span style={{animationDelay: '0s'}}>🎉</span>
                                <span style={{animationDelay: '0.2s'}}>✨</span>
                                <span style={{animationDelay: '0.4s'}}>🎊</span>
                            </div>

                            <h2 className="text-4xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 bg-clip-text text-transparent">
                                Your Surprise
                            </h2>
                        </div>

                        {/* Message Content */}
                        <div className="rounded-2xl bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 dark:from-gray-800 dark:via-rose-900/20 dark:to-amber-900/20 p-8 border border-rose-200/50 dark:border-rose-800/30">
                            <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-wrap">
                                {event.content}
                            </p>
                        </div>

                        {/* Media Grid */}
                        {event.media?.length > 0 && (
                            <div className="space-y-4">
                                <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent dark:via-rose-700"></div>
                                
                                <div className={`grid gap-4 ${event.media.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                                    {event.media.map((img: any, index: number) => (
                                        <div
                                            key={img.id}
                                            className="group relative overflow-hidden rounded-2xl shadow-lg transition-transform hover:scale-105"
                                            style={{
                                                animationDelay: `${index * 0.1}s`
                                            }}
                                        >
                                            <img
                                                src={`/storage/${img.path}`}
                                                alt=""
                                                className="w-full h-full object-cover"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Footer Message */}
                        <div className="pt-6">
                            <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                                This moment was created with love, just for you 💝
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}