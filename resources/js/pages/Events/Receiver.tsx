import AppLayout from '@/layouts/AppLayout';
import ReceiverFlow from '@/components/Events/ReceiverFlow';

export default function Receiver({ event }: any) {
    return (
        <AppLayout title={event.title}>
            <div className="flex min-h-screen items-center justify-center px-6">
                <ReceiverFlow event={event} />
            </div>
        </AppLayout>
    );
}
