import ChatWorkspace from '@/components/ChatWorkspace';
import PageHeader from '@/components/PageHeader';
import AppLayout from '@/layouts/app-layout';
import { Head, usePage } from '@inertiajs/react';
import { MessageSquare, Search } from 'lucide-react';
import { useEffect, useState } from 'react';

type Client = { id: string; name: string };

export default function AdminCustomerService() {
    const { auth } = usePage<{ auth: { user: { id: string } } }>().props;
    const [clients, setClients] = useState<Client[]>([]);
    const [selected, setSelected] = useState<Client | null>(null);
    const [search, setSearch] = useState('');
    useEffect(() => {
        fetch('/admin/customer-service/clients')
            .then((response) => response.json())
            .then(setClients)
            .catch(() => setClients([]));
    }, []);
    const shown = clients.filter((client) => client.name.toLowerCase().includes(search.toLowerCase()));
    return (
        <AppLayout>
            <Head title="Support Inbox" />
            <div className="app-page">
                <PageHeader eyebrow="Support operations" title="Customer inbox" description="Kelola percakapan support client dari satu antrean." />
                <div className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
                    <aside className="surface-card h-fit overflow-hidden lg:max-h-[720px]">
                        <div className="border-b border-ink/10 p-4">
                            <label className="relative block">
                                <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink/35" />
                                <input
                                    className="field-control pl-10"
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Cari client"
                                />
                            </label>
                        </div>
                        <div className="max-h-[600px] overflow-y-auto">
                            {shown.map((client, index) => (
                                <button
                                    key={client.id}
                                    onClick={() => setSelected(client)}
                                    className={`flex w-full items-center gap-3 border-b border-ink/10 p-4 text-left transition ${selected?.id === client.id ? 'bg-ink text-paper' : 'hover:bg-cream/35'}`}
                                >
                                    <span
                                        className={`grid size-9 shrink-0 place-items-center font-serif text-lg ${selected?.id === client.id ? 'bg-paper text-ink' : 'bg-cream'}`}
                                    >
                                        {client.name[0]}
                                    </span>
                                    <span className="min-w-0">
                                        <strong className="block truncate text-sm font-semibold">{client.name}</strong>
                                        <span className={`text-[10px] ${selected?.id === client.id ? 'text-paper/40' : 'text-ink/35'}`}>
                                            Client 0{index + 1}
                                        </span>
                                    </span>
                                </button>
                            ))}
                            {!shown.length && (
                                <div className="p-8 text-center">
                                    <MessageSquare className="mx-auto text-ink/25" />
                                    <p className="mt-3 text-xs text-ink/45">Client tidak ditemukan.</p>
                                </div>
                            )}
                        </div>
                    </aside>
                    <div>
                        {selected && (
                            <div className="mb-3 border border-ink/10 bg-panel px-4 py-3">
                                <p className="section-kicker">Active conversation</p>
                                <h2 className="font-serif text-2xl">{selected.name}</h2>
                            </div>
                        )}
                        <ChatWorkspace
                            currentUserId={auth.user.id}
                            messagesUrl={selected ? `/admin/customer-service/messages/${selected.id}` : null}
                            sendUrl={selected ? `/admin/customer-service/messages/${selected.id}` : null}
                            emptyTitle="Pilih percakapan."
                            emptyText="Pilih client dari antrean untuk membaca dan membalas pesan."
                        />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
