import { Send } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';

export type ChatMessage = { id: string; sender_id: string; receiver_id: string; message: string; created_at: string };

type Props = {
    currentUserId: string;
    messagesUrl: string | null;
    sendUrl: string | null;
    emptyTitle: string;
    emptyText: string;
};

const csrf = () => document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content ?? '';

export default function ChatWorkspace({ currentUserId, messagesUrl, sendUrl, emptyTitle, emptyText }: Props) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState('');
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!messagesUrl) {
            setMessages([]);
            return;
        }
        const controller = new AbortController();
        setLoading(true);
        setError('');
        fetch(messagesUrl, { signal: controller.signal, headers: { Accept: 'application/json' } })
            .then((response) => {
                if (!response.ok) throw new Error('Percakapan tidak dapat dimuat.');
                return response.json();
            })
            .then(setMessages)
            .catch((failure) => failure.name !== 'AbortError' && setError(failure.message))
            .finally(() => setLoading(false));
        return () => controller.abort();
    }, [messagesUrl]);

    useEffect(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages]);

    const submit = async (event: FormEvent) => {
        event.preventDefault();
        if (!sendUrl || !message.trim() || sending) return;
        setSending(true);
        setError('');
        try {
            const response = await fetch(sendUrl, {
                method: 'POST',
                headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-CSRF-TOKEN': csrf() },
                body: JSON.stringify({ message: message.trim() }),
            });
            if (!response.ok) throw new Error('Pesan gagal dikirim.');
            const sentMessage = (await response.json()) as ChatMessage;
            setMessages((current) => [...current, sentMessage]);
            setMessage('');
        } catch (failure) {
            setError(failure instanceof Error ? failure.message : 'Pesan gagal dikirim.');
        } finally {
            setSending(false);
        }
    };

    return (
        <section className="surface-card flex min-h-[560px] flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                {!messagesUrl || (!loading && messages.length === 0) ? (
                    <div className="grid h-full min-h-96 place-items-center text-center">
                        <div>
                            <p className="font-serif text-3xl">{emptyTitle}</p>
                            <p className="mt-2 text-sm text-ink/45">{emptyText}</p>
                        </div>
                    </div>
                ) : loading ? (
                    <div className="grid min-h-96 place-items-center text-sm text-ink/45">Memuat percakapan...</div>
                ) : (
                    <div className="mx-auto grid max-w-3xl gap-4">
                        {messages.map((item) => {
                            const own = String(item.sender_id) === String(currentUserId);
                            return (
                                <article
                                    key={item.id}
                                    className={`max-w-[86%] border p-4 ${own ? 'ml-auto border-ink bg-ink text-paper' : 'border-ink/10 bg-cream/40 text-ink'}`}
                                >
                                    <p className="text-sm leading-6 whitespace-pre-wrap">{item.message}</p>
                                    <time className={`mt-2 block text-[9px] tracking-wider uppercase ${own ? 'text-paper/40' : 'text-ink/35'}`}>
                                        {new Intl.DateTimeFormat('id-ID', {
                                            day: 'numeric',
                                            month: 'short',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        }).format(new Date(item.created_at))}
                                    </time>
                                </article>
                            );
                        })}
                        <div ref={bottomRef} />
                    </div>
                )}
            </div>
            <form onSubmit={submit} className="border-t border-ink/10 bg-cream/25 p-4 sm:p-5">
                {error && <p className="mb-3 text-xs text-danger">{error}</p>}
                <div className="mx-auto flex max-w-3xl gap-2">
                    <textarea
                        rows={2}
                        value={message}
                        disabled={!sendUrl || sending}
                        onChange={(event) => setMessage(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter' && !event.shiftKey) {
                                event.preventDefault();
                                event.currentTarget.form?.requestSubmit();
                            }
                        }}
                        className="textarea-control min-h-12 resize-none"
                        placeholder={sendUrl ? 'Tulis pesan...' : 'Pilih percakapan terlebih dahulu'}
                    />
                    <button
                        type="submit"
                        disabled={!sendUrl || !message.trim() || sending}
                        className="primary-action self-stretch px-4"
                        aria-label="Kirim pesan"
                    >
                        <Send size={16} />
                        <span className="hidden sm:inline">Kirim</span>
                    </button>
                </div>
            </form>
        </section>
    );
}
