import AppLayout from '@/layouts/AppLayout';
import { useForm } from '@inertiajs/react';

export default function CreateEvent() {
    const { data, setData, post, processing, errors } = useForm({
        sender_name: '',
        receiver_name: '',
        title: '',
        event_at: '',
        content: '',
        images: null as FileList | null,
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();

        post('/events', {
            forceFormData: true,
        });
    }

    return (
        <AppLayout title="Create a Surprise">
            <div className="mx-auto max-w-2xl px-6 pt-20 pb-32">
                {/* Header */}
                <div className="mb-10 text-center">
                    <h1 className="text-3xl font-bold mb-2">
                        Create a Special Moment 💖
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Fill a few details and we’ll handle the magic.
                    </p>
                </div>

                <form
                    onSubmit={submit}
                    className="rounded-2xl border bg-white p-8 shadow-sm dark:bg-[#111]"
                >
                    {/* SENDER / RECEIVER */}
                    <div className="grid gap-6 sm:grid-cols-2 mb-8">
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Your Name
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. Madin"
                                value={data.sender_name}
                                onChange={(e) =>
                                    setData('sender_name', e.target.value)
                                }
                                className="w-full rounded-lg border px-4 py-2"
                            />
                            {errors.sender_name && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.sender_name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Receiver’s Name
                            </label>
                            <input
                                type="text"
                                placeholder="Who is this for?"
                                value={data.receiver_name}
                                onChange={(e) =>
                                    setData('receiver_name', e.target.value)
                                }
                                className="w-full rounded-lg border px-4 py-2"
                            />
                            {errors.receiver_name && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.receiver_name}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* TITLE */}
                    <div className="mb-6">
                        <label className="block text-sm font-medium mb-1">
                            Event Title
                        </label>
                        <input
                            type="text"
                            placeholder="Something special for you ✨"
                            value={data.title}
                            onChange={(e) =>
                                setData('title', e.target.value)
                            }
                            className="w-full rounded-lg border px-4 py-2"
                        />
                        {errors.title && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.title}
                            </p>
                        )}
                    </div>

                    {/* DATE */}
                    <div className="mb-8">
                        <label className="block text-sm font-medium mb-1">
                            Reveal Date & Time
                        </label>
                        <input
                            type="datetime-local"
                            value={data.event_at}
                            onChange={(e) =>
                                setData('event_at', e.target.value)
                            }
                            className="w-full rounded-lg border px-4 py-2"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            This is when the surprise will unlock.
                        </p>
                        {errors.event_at && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.event_at}
                            </p>
                        )}
                    </div>

                    {/* IMAGES */}
                    <div className="mb-8">
                        <label className="block text-sm font-medium mb-2">
                            Add Photos (up to 5)
                        </label>
                        <div className="rounded-lg border border-dashed p-4 text-center">
                            <input
                                type="file"
                                multiple
                                accept="image/*"
                                onChange={(e) =>
                                    setData('images', e.target.files)
                                }
                            />
                            <p className="mt-2 text-xs text-gray-500">
                                Photos make the moment more emotional 💫
                            </p>
                        </div>
                    </div>

                    {/* MESSAGE */}
                    <div className="mb-10">
                        <label className="block text-sm font-medium mb-1">
                            Your Message
                        </label>
                        <textarea
                            placeholder="Write what you truly feel…"
                            value={data.content}
                            onChange={(e) =>
                                setData('content', e.target.value)
                            }
                            className="w-full rounded-lg border px-4 py-3"
                            rows={5}
                        />
                    </div>

                    {/* CTA */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full rounded-full bg-gradient-to-r from-rose-500 to-amber-500 py-3 text-lg font-medium text-white shadow-lg transition hover:scale-[1.02]"
                    >
                        {processing ? 'Creating…' : 'Create Surprise 🎁'}
                    </button>

                    <p className="mt-4 text-center text-xs text-gray-500">
                        Your first event is free • No credit card required
                    </p>
                </form>
            </div>
        </AppLayout>
    );
}
