import { Head, Link, usePage } from '@inertiajs/react';
import { type SharedData } from '@/types';

export default function AppLayout({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title={title}>
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-amber-50 dark:from-[#0a0a0a] dark:via-[#0f0a0a] dark:to-[#0a0a0a] text-[#1b1b18] dark:text-[#EDEDEC]">
                {/* Header */}
                <header className="mx-auto flex max-w-6xl items-center justify-between p-6">
                    <Link href="/" className="text-lg font-semibold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent hover:from-rose-700 hover:to-amber-700 transition">
                        Reveal
                    </Link>

                    <nav className="flex items-center gap-4">
                        <Link
                            href="/events/create"
                            className="rounded-full bg-gradient-to-r from-rose-500 to-amber-500 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-rose-500/30 transition hover:shadow-xl hover:shadow-rose-500/40 hover:scale-105"
                        >
                            Create Event
                        </Link>

                        {auth.user && (
                            <Link
                                href="/dashboard"
                                className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 transition"
                            >
                                Dashboard
                            </Link>
                        )}
                    </nav>
                </header>

                {/* Page content */}
                <main>{children}</main>

                {/* Footer */}
                <footer className="mt-24 border-t border-rose-100 dark:border-rose-900/30 bg-white/50 dark:bg-black/50 backdrop-blur-sm">
                    <div className="mx-auto max-w-6xl px-6 py-12">
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                            <div>
                                <h3 className="mb-4 text-lg font-semibold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
                                    Reveal
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Create moments that reveal themselves at the perfect time.
                                </p>
                            </div>

                            <div>
                                <h4 className="mb-4 text-sm font-semibold text-gray-900 dark:text-white">
                                    Product
                                </h4>
                                <ul className="space-y-2 text-sm">
                                    <li>
                                        <Link href="/events/create" className="text-gray-600 dark:text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 transition">
                                            Create Event
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/features" className="text-gray-600 dark:text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 transition">
                                            Features
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/pricing" className="text-gray-600 dark:text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 transition">
                                            Pricing
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="mb-4 text-sm font-semibold text-gray-900 dark:text-white">
                                    Company
                                </h4>
                                <ul className="space-y-2 text-sm">
                                    <li>
                                        <Link href="/about" className="text-gray-600 dark:text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 transition">
                                            About
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/blog" className="text-gray-600 dark:text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 transition">
                                            Blog
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/contact" className="text-gray-600 dark:text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 transition">
                                            Contact
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="mb-4 text-sm font-semibold text-gray-900 dark:text-white">
                                    Legal
                                </h4>
                                <ul className="space-y-2 text-sm">
                                    <li>
                                        <Link href="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 transition">
                                            Privacy Policy
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/terms" className="text-gray-600 dark:text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 transition">
                                            Terms of Service
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="mt-8 border-t border-rose-100 dark:border-rose-900/30 pt-8 text-center text-sm text-gray-600 dark:text-gray-400">
                            <p>© {new Date().getFullYear()} Reveal. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}