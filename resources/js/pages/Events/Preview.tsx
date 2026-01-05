import AppLayout from '@/layouts/AppLayout';
import ReceiverFlow from '@/components/Events/ReceiverFlow';

export default function Preview({ event }: any) {
    return (
        <AppLayout title="Preview as Receiver">
            <div className="mx-auto max-w-md px-6 pt-20 pb-32">
                <ReceiverFlow event={event} preview />
            </div>
        </AppLayout>
    );
}
