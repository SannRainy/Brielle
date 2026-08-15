import ChatWorkspace from '@/components/ChatWorkspace';
import PageHeader from '@/components/PageHeader';
import AppLayout from '@/layouts/app-layout';
import { Head, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function CustomerService() {
    const { auth } = usePage<{ auth: { user: { id: string } } }>().props;
    const [online, setOnline] = useState(false);
    useEffect(() => {
        fetch('/customer-service/admin-status')
            .then((response) => response.json())
            .then((data) => setOnline(Boolean(data.isOnline)))
            .catch(() => setOnline(false));
    }, []);
    return (
        <AppLayout>
            <Head title="Customer Service" />
            <div className="app-page">
                <PageHeader
                    eyebrow="Support channel"
                    title="Customer service"
                    description="Sampaikan pertanyaan atau konteks issue langsung kepada tim administrasi."
                    actions={
                        <span
                            className={`border px-3 py-2 text-[10px] font-semibold tracking-wider uppercase ${online ? 'border-success/30 bg-success-soft text-success' : 'border-ink/15 bg-cream text-ink/45'}`}
                        >
                            {online ? 'Admin online' : 'Admin offline'}
                        </span>
                    }
                />
                <ChatWorkspace
                    currentUserId={auth.user.id}
                    messagesUrl="/customer-service/messages"
                    sendUrl="/customer-service/messages"
                    emptyTitle="Mulai percakapan."
                    emptyText="Pesan Anda akan diteruskan ke administrator."
                />
            </div>
        </AppLayout>
    );
}
