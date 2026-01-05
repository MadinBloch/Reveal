import { Link } from '@inertiajs/react';

export default function Welcome() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-amber-50 dark:from-[#0a0a0a] dark:via-[#0f0a0a] dark:to-[#0a0a0a]">
            {/* Header */}
            <header className="mx-auto flex max-w-6xl items-center justify-between p-6">
                <h1 className="text-lg font-semibold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
                    Reveal
                </h1>

                <nav className="flex items-center gap-4">
                    <Link
                        href="/create"
                        className="rounded-full bg-gradient-to-r from-rose-500 to-amber-500 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-rose-500/30 transition hover:shadow-xl hover:shadow-rose-500/40"
                    >
                        Create Event
                    </Link>
                </nav>
            </header>

            {/* HERO with Illustration */}
            <section className="mx-auto max-w-6xl px-6 pt-12 pb-24">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                    {/* Left: Text Content */}
                    <div className="text-center lg:text-left order-2 lg:order-1">
                        <h1 className="mb-6 text-5xl lg:text-6xl font-bold leading-tight bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 bg-clip-text text-transparent">
                            Create moments that<br />reveal themselves
                        </h1>

                        <p className="mb-10 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                            Reveal lets you create a surprise that unlocks at the perfect time.
                            Birthdays, anniversaries, proposals, or just a moment that matters.
                        </p>

                        <Link
                            href="/create"
                            className="inline-block rounded-full bg-gradient-to-r from-rose-500 to-amber-500 px-10 py-4 text-lg font-semibold text-white shadow-2xl shadow-rose-500/40 transition hover:scale-105 hover:shadow-rose-500/60"
                        >
                            Create a Surprise ✨
                        </Link>

                        <p className="mt-6 text-sm text-gray-500 dark:text-gray-500">
                            No credit card required • Free to start
                        </p>
                    </div>

                    {/* Right: Illustration */}
                    <div className="order-1 lg:order-2 flex justify-center">
                        <div className="relative w-full max-w-md">
                            {/* Ambient glow effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-rose-400/20 via-pink-400/20 to-amber-400/20 blur-3xl rounded-full"></div>
                            
                            {/* Main illustration container */}
                            <div className="relative bg-gradient-to-br from-white to-rose-50 dark:from-gray-900 dark:to-rose-950 rounded-3xl p-8 shadow-2xl">
                                {/* Phone mockup */}
                                <div className="relative mx-auto w-64 h-[500px] bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3rem] shadow-2xl overflow-hidden border-8 border-gray-900">
                                    {/* Phone notch */}
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-10"></div>
                                    
                                    {/* Phone screen */}
                                    <div className="h-full bg-gradient-to-br from-rose-100 via-pink-100 to-amber-100 dark:from-gray-800 dark:via-rose-900 dark:to-amber-900 pt-8 px-6 flex flex-col items-center justify-center">
                                        {/* Floating hearts animation */}
                                        <div className="absolute top-20 left-8 text-2xl animate-bounce" style={{animationDelay: '0s', animationDuration: '3s'}}>
                                            💕
                                        </div>
                                        <div className="absolute top-32 right-8 text-xl animate-bounce" style={{animationDelay: '1s', animationDuration: '2.5s'}}>
                                            ✨
                                        </div>
                                        <div className="absolute bottom-32 left-12 text-xl animate-bounce" style={{animationDelay: '2s', animationDuration: '3.5s'}}>
                                            💫
                                        </div>
                                        
                                        {/* Countdown display */}
                                        <div className="relative z-10 text-center">
                                            <div className="mb-6 text-sm font-medium text-rose-700 dark:text-rose-300">
                                                Your Surprise Reveals In
                                            </div>
                                            
                                            {/* Timer circles */}
                                            <div className="flex gap-3 mb-8">
                                                <div className="flex flex-col items-center">
                                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg animate-pulse">
                                                        05
                                                    </div>
                                                    <span className="text-xs mt-2 text-gray-600 dark:text-gray-400">days</span>
                                                </div>
                                                <div className="flex flex-col items-center">
                                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                                                        12
                                                    </div>
                                                    <span className="text-xs mt-2 text-gray-600 dark:text-gray-400">hrs</span>
                                                </div>
                                                <div className="flex flex-col items-center">
                                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                                                        34
                                                    </div>
                                                    <span className="text-xs mt-2 text-gray-600 dark:text-gray-400">min</span>
                                                </div>
                                            </div>
                                            
                                            {/* Message preview */}
                                            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-pink-500"></div>
                                                    <span className="text-sm font-medium text-gray-800 dark:text-gray-200">Someone special</span>
                                                </div>
                                                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full mb-1.5"></div>
                                                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full w-3/4"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Decorative elements around phone */}
                                <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-amber-400 to-rose-400 rounded-full opacity-30 blur-xl"></div>
                                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-br from-rose-400 to-pink-400 rounded-full opacity-30 blur-xl"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* USE CASE CARDS */}
            <section className="mx-auto mt-12 max-w-6xl px-6 pb-24">
                <h2 className="mb-12 text-center text-3xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
                    Made for every special moment
                </h2>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {/* Card 1 */}
                    <div className="group rounded-2xl border border-rose-100 bg-white p-6 shadow-sm transition hover:shadow-xl hover:shadow-rose-500/10 hover:-translate-y-1 dark:bg-[#111] dark:border-rose-900/30">
                        <div className="text-4xl mb-3">🎂</div>
                        <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Birthdays</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Create a message or memory that opens exactly at midnight.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="group rounded-2xl border border-pink-100 bg-white p-6 shadow-sm transition hover:shadow-xl hover:shadow-pink-500/10 hover:-translate-y-1 dark:bg-[#111] dark:border-pink-900/30">
                        <div className="text-4xl mb-3">💍</div>
                        <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Anniversaries</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Relive memories with words and photos that reveal together.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="group rounded-2xl border border-rose-100 bg-white p-6 shadow-sm transition hover:shadow-xl hover:shadow-rose-500/10 hover:-translate-y-1 dark:bg-[#111] dark:border-rose-900/30">
                        <div className="text-4xl mb-3">💌</div>
                        <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Proposals</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Build anticipation, then reveal the message that changes everything.
                        </p>
                    </div>

                    {/* Card 4 */}
                    <div className="group rounded-2xl border border-amber-100 bg-white p-6 shadow-sm transition hover:shadow-xl hover:shadow-amber-500/10 hover:-translate-y-1 dark:bg-[#111] dark:border-amber-900/30">
                        <div className="text-4xl mb-3">🎉</div>
                        <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Surprises</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Surprise friends or family with a countdown they won't forget.
                        </p>
                    </div>

                    {/* Card 5 */}
                    <div className="group rounded-2xl border border-pink-100 bg-white p-6 shadow-sm transition hover:shadow-xl hover:shadow-pink-500/10 hover:-translate-y-1 dark:bg-[#111] dark:border-pink-900/30">
                        <div className="text-4xl mb-3">📸</div>
                        <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Memories</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Combine messages and photos into a single reveal moment.
                        </p>
                    </div>

                    {/* Card 6 */}
                    <div className="group rounded-2xl border border-rose-100 bg-white p-6 shadow-sm transition hover:shadow-xl hover:shadow-rose-500/10 hover:-translate-y-1 dark:bg-[#111] dark:border-rose-900/30">
                        <div className="text-4xl mb-3">✨</div>
                        <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Just Because</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            You don't need a reason to create a meaningful moment.
                        </p>
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="mx-auto my-32 max-w-4xl px-6 text-center">
                <div className="relative rounded-3xl bg-gradient-to-br from-rose-500 via-pink-500 to-amber-500 p-12 shadow-2xl">
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-3xl"></div>
                    <div className="relative">
                        <h2 className="mb-6 text-4xl font-bold text-white">
                            Ready to create something special?
                        </h2>
                        <p className="mb-8 text-lg text-white/90">
                            Join thousands creating unforgettable moments
                        </p>
                        <Link
                            href="/events/create"
                            className="inline-block rounded-full bg-white px-10 py-4 text-lg font-semibold text-rose-600 shadow-xl transition hover:scale-105"
                        >
                            Start Creating →
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}