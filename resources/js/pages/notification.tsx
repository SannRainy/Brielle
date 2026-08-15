import NotificationModal from '@/components/NotificationModal';
import PageHeader from '@/components/PageHeader';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import axios from 'axios';
import { Archive, Bell, CheckCircle2, Clock3, Mail } from 'lucide-react';
import { useState } from 'react';

interface Notification {
    id: number;
    user_id: number;
    title: string;
    message: string;
    is_read: boolean;
    created_at: string;
    updated_at: string;
}
interface Props {
    notifications: Notification[];
    auth: { user: { id: number; name: string; role: 'client' | 'developer' | 'admin' } };
}
const timeAgo = (value: string) => {
    const seconds = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 1000));
    if (seconds < 60) return `${seconds} detik lalu`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)} menit lalu`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} jam lalu`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)} hari lalu`;
    return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

export default function Notifications({ notifications }: Props) {
    const [filter, setFilter] = useState<'unread' | 'read'>('unread');
    const [selected, setSelected] = useState<Notification | null>(null);
    const [items, setItems] = useState(notifications);
    const [loading, setLoading] = useState<number | null>(null);
    const unread = items.filter((item) => !item.is_read).length;
    const read = items.length - unread;
    const visible = items
        .filter((item) => (filter === 'unread' ? !item.is_read : item.is_read))
        .sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));
    const open = async (notification: Notification) => {
        setSelected(notification);
        if (!notification.is_read) {
            setLoading(notification.id);
            try {
                await axios.post(`/notification/${notification.id}/mark-as-read`);
                setItems((list) => list.map((item) => (item.id === notification.id ? { ...item, is_read: true } : item)));
                window.dispatchEvent(new CustomEvent('notifications:read'));
            } finally {
                setLoading(null);
            }
        }
    };
    return (
        <AppLayout>
            <Head title={`Notifikasi${unread ? ` (${unread})` : ''}`} />
            <div className="app-page">
                <PageHeader eyebrow="Inbox" title="Notifikasi" description="Ikuti perubahan status, assignment, dan aktivitas penting workspace." />
                <div className="grid gap-5 lg:grid-cols-[240px_1fr]">
                    <aside className="h-fit border border-ink/15 bg-cream/35 p-3">
                        <p className="px-3 py-2 text-[10px] font-semibold tracking-[0.12em] text-rust uppercase">Kotak masuk</p>
                        {(
                            [
                                ['unread', 'Belum dibaca', unread, Mail],
                                ['read', 'Sudah dibaca', read, Archive],
                            ] as const
                        ).map(([type, label, count, Icon]) => (
                            <button
                                key={type}
                                onClick={() => setFilter(type)}
                                className={`mt-1 flex w-full items-center gap-3 border-l-2 px-3 py-3 text-sm font-semibold transition ${filter === type ? 'border-rust bg-paper text-ink' : 'border-transparent text-ink/55 hover:bg-paper/60'}`}
                            >
                                <Icon size={17} />
                                <span className="flex-1 text-left">{label}</span>
                                <span
                                    className={`grid h-6 min-w-6 place-items-center px-1 font-serif text-sm ${filter === type ? 'bg-rust text-paper' : 'bg-paper'}`}
                                >
                                    {count}
                                </span>
                            </button>
                        ))}
                    </aside>
                    <section className="surface-card overflow-hidden">
                        {visible.length ? (
                            <div className="divide-y divide-ink/5">
                                {visible.map((notification) => (
                                    <button
                                        key={notification.id}
                                        onClick={() => void open(notification)}
                                        className="notification-item flex w-full items-start gap-4 p-5 text-left transition hover:bg-cream/25 sm:p-6"
                                    >
                                        <span
                                            className={`grid h-11 w-11 shrink-0 place-items-center border ${notification.is_read ? 'border-ink/10 bg-cream text-ink/35' : 'border-ink/15 bg-skywash text-ink'}`}
                                        >
                                            {loading === notification.id ? (
                                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                            ) : notification.is_read ? (
                                                <CheckCircle2 size={19} />
                                            ) : (
                                                <Bell size={19} />
                                            )}
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="flex items-start justify-between gap-3">
                                                <span className="block font-serif text-lg font-medium text-ink">{notification.title}</span>
                                                {!notification.is_read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-rust" />}
                                            </span>
                                            <span className="mt-2 line-clamp-2 block text-sm leading-6 text-ink/55">{notification.message}</span>
                                            <span className="mt-3 flex items-center gap-1.5 text-xs font-bold text-ink/35">
                                                <Clock3 size={13} />
                                                {timeAgo(notification.created_at)}
                                            </span>
                                        </span>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="grid min-h-96 place-items-center p-8 text-center">
                                <div>
                                    <span className="mx-auto grid h-16 w-16 place-items-center border border-ink/10 bg-cream">
                                        <CheckCircle2 className="text-rust" size={27} />
                                    </span>
                                    <h3 className="mt-5 font-serif text-xl">{filter === 'unread' ? 'Semua sudah dibaca' : 'Belum ada riwayat'}</h3>
                                    <p className="mt-2 text-sm text-ink/35">
                                        {filter === 'unread' ? 'Tidak ada notifikasi baru saat ini.' : 'Notifikasi yang dibaca akan muncul di sini.'}
                                    </p>
                                </div>
                            </div>
                        )}
                    </section>
                </div>
            </div>
            {selected && (
                <NotificationModal
                    isOpen
                    onClose={() => setSelected(null)}
                    title={selected.title}
                    message={selected.message}
                    createdAt={selected.created_at}
                />
            )}
        </AppLayout>
    );
}
